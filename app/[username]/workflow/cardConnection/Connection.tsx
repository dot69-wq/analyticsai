"use client";

import React, { useCallback, useEffect, useMemo } from "react";
import ReactFlow, {
    addEdge,
    useEdgesState,
    useNodesState,
    Connection,
    NodeChange,
    NodePositionChange,
} from "reactflow";
import {
    Box,
} from "@mui/material";
import "reactflow/dist/style.css";
import TaskCard from "../components/TaskCard";
import { dataBlock } from "../NewWorkflow";
import TaskFlowCard from "../view/components/TaskFlowCard";
import update from "immutability-helper";
import { CustomNode, taskData } from "./Constant"


type SqlType = "query" | "model" | "script";

export interface SqlBlock {
    id: string;
    type: SqlType;
}

const nodeTypes = { customNode: CustomNode };

interface workflowProps {
    setOpen?: React.Dispatch<React.SetStateAction<boolean>>;
    workflowData: dataBlock[];
    mode: string;
    setModalMode?: React.Dispatch<React.SetStateAction<string>>;
    setWorkflowData?: React.Dispatch<React.SetStateAction<dataBlock[] | []>>;
}


const WorkflowMovement = (props: workflowProps) => {
    const {
        setOpen,
        workflowData,
        mode,
        setModalMode,
        setWorkflowData
    } = props;

    const [edges, setEdges, onEdgesChange] = useEdgesState([]);

    const getNodePosition = (index: number) => {
        const cardsPerRow = 4;
        const xSpacing = 300;
        const ySpacing = mode === "view" ? 115 : 175;

        const row = Math.floor(index / cardsPerRow);
        const col = index % cardsPerRow;

        return {
            x: col * xSpacing + 5,
            y: row * ySpacing,
        };
    };

    const moveCard = useCallback((dragIndex: number, hoverIndex: number) => {
        setWorkflowData?.((prev) =>
            update(prev, {
                $splice: [
                    [dragIndex, 1],
                    [hoverIndex, 0, prev[dragIndex]],
                ],
            })
        );
    }, [setWorkflowData]);

    // Memoized function to create nodes from workflowData
    const createNodes = useCallback(() => {
        return mode === "edit" && workflowData?.length > 0
            ? workflowData.map((node, index) => ({
                id: node.id,
                type: "customNode",
                position: node.position || getNodePosition(index),
                data: {
                    label: (
                        setOpen && setModalMode &&
                        <TaskCard setOpen={setOpen} setModalMode={setModalMode} id={node?.id} index={index} moveCard={moveCard} />
                    ),
                },
            }))
            : mode === "view" && taskData?.length > 0
                ? taskData.map((node, index) => ({
                    id: node.id,
                    type: "customNode",
                    position: getNodePosition(index),
                    data: {
                        label: <TaskFlowCard data={node} />,
                    },
                }))
                : [];
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [workflowData, mode, setOpen, setModalMode, moveCard]);

    const [nodes, setNodes, onNodesChangeInternal] = useNodesState(createNodes());

    useEffect(() => {
        setNodes(createNodes());
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [workflowData.length, mode, setNodes]);

    const onConnect = useCallback(
        (connection: Connection) => {
            setEdges((prev) =>
                addEdge(
                    { ...connection, animated: true, type: "straight" },
                    prev
                )
            );
        },
        [setEdges]
    );

    const onNodesChange = (changes: NodeChange[]) => {
        onNodesChangeInternal(changes); // update ReactFlow UI

        const nodeMoved = changes.some(
            (change) => change.type === "position" && (change as NodePositionChange).position
        );

        // If a node was moved, clear all edges
        if (mode === "edit" && nodeMoved) {
            setEdges([]);
        }

        // Update positions in workflowData
        if (mode === "edit" && setWorkflowData) {
            setWorkflowData((prev) =>
                prev.map((node) => {
                    const change = changes.find((c) => {
                        // Only check position changes that have an id
                        return c.type === 'position' &&
                            'id' in c &&
                            (c as NodePositionChange).id === node.id;
                    });

                    if (change?.type === 'position' && (change as NodePositionChange).position) {
                        return {
                            ...node,
                            position: (change as NodePositionChange).position,
                        };
                    }
                    return node;
                })
            );
        }
    };

    const containerHeight = useMemo(() => {
        if (!nodes.length) return "150px";

        const nodePositions = nodes.map(node => node.position.y);
        const minY = Math.min(...nodePositions);
        const maxY = Math.max(...nodePositions);

        return `${maxY - minY + 110}px`;
    }, [nodes]);

    return (
        <Box
            sx={{
                width: "100%",
                height: mode === "view" ? containerHeight : "calc(100vh - 25rem)",
                bgcolor: "transparent",
                display: "flex",
                justifyContent: "space-between",
                padding: 1
            }}
        >
            <ReactFlow
                style={{ minHeight: "100%" }}
                defaultViewport={{ x: 10, y: 16, zoom: 1 }}
                nodes={nodes}
                nodeTypes={nodeTypes}
                edges={edges}
                onConnect={mode === "edit" ? onConnect : undefined}
                onEdgesChange={mode === "edit" ? onEdgesChange : undefined}
                onNodesChange={onNodesChange}
                onEdgeDoubleClick={(event, edge) => {
                    if (mode === "edit") {
                        setEdges((eds) => eds.filter((e) => e.id !== edge.id));
                    }
                }}
                nodesDraggable={mode === "edit"}
                nodesConnectable={mode === "edit"}
                elementsSelectable={mode === "edit"}
                panOnDrag={mode === "view"}
                zoomOnScroll={mode === "view"}
                fitView={mode === "view"}
            />

        </Box>
    );
};

export default WorkflowMovement;
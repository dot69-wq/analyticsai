
import { Box } from "@mui/material";
import {
    Handle,
    Position,
} from "reactflow";
import { v4 as uuidv4 } from "uuid";

interface CustomNodeData {
    label: string;
}


interface CustomNodeProps {
    data: CustomNodeData;
}

export const taskData = [
    {
        id: uuidv4(),
        titleKey: "Task 1:",
        titleValue: "Extract Orders",
        language: "SQL",
        duration: "1m 12s",
        color: "#3B5EBE80"

    },
    {
        id: uuidv4(),
        titleKey: "Task 2:",
        titleValue: "Clean & Transform",
        language: "Python",
        duration: "2m 45s",
        color: "#2B6B5980",

    },
    {
        id: uuidv4(),
        titleKey: "Task 3:",
        titleValue: "Load to Warehouse",
        language: "DBT",
        duration: "3m 50s",
        color: "#F9867580",
    },

];

export const CustomNode = ({ data }: CustomNodeProps) => (
    <Box
        sx={{
            borderRadius: 3,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: 2,
            position: "relative",
        }}
    >
        <Handle
            type="source"
            position={Position.Right}
            id="right"
            style={{
                width: 12,
                height: 20,
                borderRadius: 2,
                background: "#313131", // MUI Blue
                border: `0.94px solid #FFFFFF1C`,
            }}
        />

        <Handle
            type="target"
            position={Position.Left}
            id="left"
            style={{
                width: 12,
                height: 20,
                borderRadius: 2,
                background: "#313131", // MUI Blue
                border: `0.94px solid #FFFFFF1C`,
            }}
        />


        <Handle
            type="source"
            position={Position.Bottom}
            id="bottom"
            style={{
                width: 20,
                height: 12,
                borderRadius: 2,
                background: "#313131", // MUI Blue
                border: `0.94px solid #FFFFFF1C`,
            }}
        />

        <Handle
            type="target"
            position={Position.Top}
            id="top"
            style={{
                width: 20,
                height: 12,
                borderRadius: 2,
                background: "#313131", // MUI Blue
                border: `0.94px solid #FFFFFF1C`,
            }}
        />



        <strong>{data.label}</strong>
    </Box>
);
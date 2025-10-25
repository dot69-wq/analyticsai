import { Box, Typography, Stack, Button, InputBase, useTheme } from '@mui/material'
import React, { RefObject, useEffect, useRef, useState } from 'react'
import CustomEditor from './Editor'
import Toggle from "./Toggler";
import BaseComponentNew from "./BaseComponent";
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';

interface sqlType {
    openSidebar: boolean;
    onRun: () => Promise<void>;
    handleChange: (value: string | undefined) => void;
    code: string | undefined;
    addData: () => void;
    isAiAssistent: boolean;
    setIsAiAssistent: React.Dispatch<React.SetStateAction<boolean>>;
    isResult: boolean;
    setSidebarWidth: React.Dispatch<React.SetStateAction<number>>;
    sidebarWidth: number;
    containerRef: RefObject<HTMLDivElement | null>;
    sidebarRef: RefObject<HTMLDivElement | null>
    editorWidth?: number;
    setEditorWidth: React.Dispatch<React.SetStateAction<number>>;
    setIsManuallyResizing: React.Dispatch<React.SetStateAction<boolean>>;

}

const MIN_EDITOR_WIDTH = 350;
const MIN_SIDEBAR_WIDTH = 320;

const SqlEditorComponent = (props: sqlType) => {
    const { onRun, handleChange, code, addData, isAiAssistent, isResult, setSidebarWidth, // NEW
        sidebarWidth, containerRef, sidebarRef, setIsAiAssistent,
        editorWidth, setEditorWidth, setIsManuallyResizing
    } = props;


    const [value, setValue] = useState(0);
    const theme = useTheme();
    const isDarkMode = theme.palette.mode === "dark";
    const collapsed = useSelector((state: RootState) => state.collapse.collapse);

    // Width constants
    const GLOBAL_SIDEBAR_COLLAPSED = 80;
    const GLOBAL_SIDEBAR_EXPANDED = 180;
    const DATABASE_SIDEBAR_WIDTH = 320;
    const ASSISTANT_WIDTH = isAiAssistent ? 320 : 0;
    const MIN_WIDTH = 350;

    const getGlobalSidebarWidth = () => {
        return collapsed ? GLOBAL_SIDEBAR_EXPANDED : GLOBAL_SIDEBAR_COLLAPSED;
    };

    const calculateMaxWidth = () => {
        const globalSidebarWidth = getGlobalSidebarWidth();
        return window.innerWidth - globalSidebarWidth - DATABASE_SIDEBAR_WIDTH - ASSISTANT_WIDTH;
    };


    // For editor bottom resizing
    const editorRef = useRef<HTMLDivElement>(null);
    const [isEditorResizing, setIsEditorResizing] = useState(false);


    const handlePageResizeLeft = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        setIsManuallyResizing(true);

        const startX = e.clientX;
        const sidebarCurrentWidth = sidebarRef.current?.getBoundingClientRect().width || sidebarWidth;
        const editorCurrentWidth = containerRef.current?.getBoundingClientRect().width || editorWidth;
        let totalWidth = 0
        if (editorCurrentWidth) {
            totalWidth = sidebarCurrentWidth + editorCurrentWidth
        } else {
            totalWidth = sidebarCurrentWidth
        }


        // Store initial positions
        const initialPositions = {
            sidebar: sidebarCurrentWidth,
            editor: editorCurrentWidth,
            total: totalWidth
        };

        const onMouseMove = (moveEvent: MouseEvent) => {
            const deltaX = moveEvent.clientX - startX;

            // Compute intended widths
            const intendedSidebarWidth = initialPositions.sidebar + deltaX;
            //let intendedEditorWidth = initialPositions.total - intendedSidebarWidth;

            // Clamp both to prevent invalid sizes
            let newSidebarWidth = Math.max(MIN_SIDEBAR_WIDTH, Math.min(intendedSidebarWidth, initialPositions.total - MIN_EDITOR_WIDTH));
            let newEditorWidth = initialPositions.total - newSidebarWidth;

            // Round to nearest integer for better layout paint performance
            newSidebarWidth = Math.round(newSidebarWidth);
            newEditorWidth = Math.round(newEditorWidth);

            // ✅ Guard: do NOT apply if clamped value equals MIN but intended is less (prevents flicker)
            if (intendedSidebarWidth < MIN_SIDEBAR_WIDTH) return;

            // Apply to DOM
            if (sidebarRef.current) {
                sidebarRef.current.style.width = `${newSidebarWidth}px`;
                sidebarRef.current.style.flex = '0 0 auto';
                sidebarRef.current.style.minWidth = `${newSidebarWidth}px`;
                sidebarRef.current.style.willChange = 'width';
            }

            if (containerRef.current) {
                containerRef.current.style.width = `${newEditorWidth}px`;
                containerRef.current.style.flex = '0 0 auto';
                containerRef.current.style.minWidth = `${newEditorWidth}px`;
                containerRef.current.style.willChange = 'width';
            }
        };



        const onMouseUp = () => {
            // Get final dimensions from DOM
            const finalSidebarWidth = sidebarRef.current?.getBoundingClientRect().width || sidebarWidth;
            const finalEditorWidth = containerRef.current?.getBoundingClientRect().width || editorWidth;

            // Update state
            setSidebarWidth(finalSidebarWidth);
            if (finalEditorWidth)
                setEditorWidth(finalEditorWidth);
            setIsManuallyResizing(false);

            // Clean up styles
            if (sidebarRef.current) {
                sidebarRef.current.style.minWidth = '';
            }
            if (containerRef.current) {
                containerRef.current.style.minWidth = '';
            }

            document.removeEventListener('mousemove', onMouseMove);
            document.removeEventListener('mouseup', onMouseUp);
        };

        document.addEventListener('mousemove', onMouseMove);
        document.addEventListener('mouseup', onMouseUp);
    };


    const handlePageResizeRight = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        setIsManuallyResizing(true);
        if (!containerRef.current) return;

        const startX = e.clientX;
        const startWidth = containerRef.current.offsetWidth;
        // const startLeftOffset = leftOffset;

        const onMouseMove = (moveEvent: MouseEvent) => {
            if (!containerRef.current) return;

            const deltaX = moveEvent.clientX - startX;
            let newWidth = startWidth + deltaX;

            // Calculate the maximum width based on current left offset
            const maxPossibleWidth = window.innerWidth - getGlobalSidebarWidth() - DATABASE_SIDEBAR_WIDTH - ASSISTANT_WIDTH;

            // Clamp the new width
            newWidth = Math.max(MIN_WIDTH, Math.min(newWidth, maxPossibleWidth));

            containerRef.current.style.width = `${newWidth}px`;
            // setWidth(newWidth);
        };

        const onMouseUp = () => {
            setIsManuallyResizing(false);
            document.removeEventListener("mousemove", onMouseMove);
            document.removeEventListener("mouseup", onMouseUp);
        };

        document.addEventListener("mousemove", onMouseMove);
        document.addEventListener("mouseup", onMouseUp);
    };


    useEffect(() => {
        const handleResize = () => {
            if (containerRef.current) {
                const currentMaxWidth = calculateMaxWidth();
                if (containerRef.current.offsetWidth > currentMaxWidth) {
                    containerRef.current.style.width = `${Math.max(MIN_WIDTH, currentMaxWidth)}px`;
                    // setWidth(Math.max(MIN_WIDTH, currentMaxWidth));
                }
            }
        };

        window.addEventListener('resize', handleResize);
        handleResize(); // Run initially

        return () => window.removeEventListener('resize', handleResize);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [collapsed]);

    const initialContainerHeight = isResult ? 470 : window.innerHeight - 38; // or whatever your default was
    const initialEditorHeight = 155;
    const minEditorHeight = 155;
    const [height, setHeight] = useState(initialContainerHeight);
    const actualEditorHeightRef = useRef<HTMLDivElement>(null);

    const handleEditorResizeBottom = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        setIsEditorResizing(true);

        const startY = e.clientY;
        const startHeight = height; // assuming 'height' is from a ref or state

        const onMouseMove = (moveEvent: MouseEvent) => {

            const deltaY = moveEvent.clientY - startY;
            const newContainerHeight = Math.max(200, startHeight + deltaY);
            setHeight(newContainerHeight);

            if (actualEditorHeightRef.current) {
                const calculatedEditorHeight =
                    newContainerHeight - (initialContainerHeight - initialEditorHeight);

                const newEditorHeight = Math.max(minEditorHeight, calculatedEditorHeight);

                actualEditorHeightRef.current.style.height = `${newEditorHeight}px`;
            }
        };
        const onMouseUp = () => {
            setIsEditorResizing(false);
            document.removeEventListener("mousemove", onMouseMove);
            document.removeEventListener("mouseup", onMouseUp);
        };

        document.addEventListener("mousemove", onMouseMove);
        document.addEventListener("mouseup", onMouseUp);
    };

    useEffect(() => {
        if (isResult) {
            setHeight(window.innerHeight - 355)
        } else if (isResult === false) {
            setHeight(window.innerHeight - 38)
        }

    }, [isResult])

    useEffect(() => {
        if (isAiAssistent) {

            const maxPossibleWidth = window.innerWidth - getGlobalSidebarWidth() - DATABASE_SIDEBAR_WIDTH - ASSISTANT_WIDTH;

            // Clamp the new width
            // newWidth = Math.max(MIN_WIDTH, Math.min(newWidth, maxPossibleWidth));
            if (containerRef.current)
                containerRef.current.style.width = `${maxPossibleWidth}px`;
        }

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isAiAssistent])


    return (
        <Box sx={{ margin: isAiAssistent ? "1rem 0" : "1rem", position: "relative", display: 'flex' }}>
            <Button
                variant="contained"
                sx={{
                    textTransform: 'none',
                    bgcolor: "#00ADED",
                    minWidth: 21, // Use minWidth instead of width to prevent squeezing
                    height: 18, // Reduced height
                    fontSize: "10px", // Smaller font size
                    padding: '0 4px', // Reduce horizontal padding
                    position: 'absolute',
                    top: "2.75rem",
                    right: "2.5rem",
                    zIndex: 99,
                    // Remove default button padding
                    '&.MuiButton-root': {
                        padding: 0
                    }
                }}
                onClick={() => setIsAiAssistent(true)}
            >
                AI
            </Button>
            <Box
                // ref={containerRef}
                sx={{
                    height: "100%",
                    // width: width ? `${width}px` : "100%",
                    width: "100%",
                    //flexGrow: 1,
                    position: "relative",
                    overflowY: "auto",
                    overflow: "visible",
                    // marginLeft: `${leftOffset}px`,
                    minWidth: `${MIN_WIDTH}px`,
                    transition: "width 0.2s ease, margin-left 0.2s ease",
                }}
            >

                <Box
                    sx={{
                        height: "calc(100vh - 2rem)",
                        // overflow: "auto",
                        scrollbarWidth: "thin",
                        "&::-webkit-scrollbar": {
                            width: "7px",
                            height: "7px",
                        },
                        "&::-webkit-scrollbar-thumb": {
                            backgroundColor: isDarkMode ? "#555" : "#ccc",
                            borderRadius: "4px",
                            visibility: "hidden",
                        },
                        "&:hover::-webkit-scrollbar-thumb": {
                            visibility: "visible",
                        },
                        "&::-webkit-scrollbar-track": {
                            backgroundColor: "transparent",
                            borderRadius: "4px",
                        },
                        // bgcolor: "red",
                        display: "flex",
                        flexDirection: "column"
                    }}
                >
                    {/* Editor Section with bottom resize */}
                    <Box
                        ref={editorRef}
                        sx={{
                            position: "relative",
                            padding: "3rem 2rem",
                            bgcolor: isDarkMode ? "#262626" : "#F5F5F5",
                            borderRadius: "16px",
                            mb: 2,
                            p: 4,
                            boxShadow: isDarkMode ? "none" : "rgba(100, 100, 111, 0.2) 0px 7px 29px 0px",
                            // minHeight: "40vh",
                            overflowY: "auto",
                            overflow: "visible",
                            transition: isEditorResizing ? "none" : "height 0.2s ease",
                            scrollbarWidth: "thin",
                            height: height, // Add this
                            minHeight: height,
                            "&::-webkit-scrollbar": {
                                width: "7px",
                                height: "7px",
                            },
                            "&::-webkit-scrollbar-thumb": {
                                backgroundColor: isDarkMode ? "#555" : "#ccc",
                                borderRadius: "4px",
                                visibility: "hidden",
                            },
                            "&:hover::-webkit-scrollbar-thumb": {
                                visibility: "visible",
                            },
                            "&::-webkit-scrollbar-track": {
                                backgroundColor: "transparent",
                                borderRadius: "4px",
                            },
                        }}
                    >
                        <Box

                            sx={{
                                height: "100%",
                                overflow: "auto",
                                scrollbarWidth: "thin",
                                "&::-webkit-scrollbar": {
                                    width: "7px",
                                    height: "7px",
                                },
                                "&::-webkit-scrollbar-thumb": {
                                    backgroundColor: isDarkMode ? "#555" : "#ccc",
                                    borderRadius: "4px",
                                    visibility: "hidden",
                                },
                                "&:hover::-webkit-scrollbar-thumb": {
                                    visibility: "visible",
                                },
                                "&::-webkit-scrollbar-track": {
                                    backgroundColor: "transparent",
                                    borderRadius: "4px",
                                },
                                display: "flex",
                                flexDirection: "column"
                            }}
                        >
                            <Toggle value={value} setValue={setValue} />
                            <Box
                                sx={{
                                    p: 2,
                                    bgcolor: "#262626",
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                    // flex: 1
                                }}
                            >
                                <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
                                    <Typography
                                        sx={{
                                            fontWeight: 700,
                                            fontSize: "16px",
                                        }}
                                    >
                                        SQL Editor
                                    </Typography>
                                </Box>

                                <Stack direction="row" spacing={1}>
                                    <Button
                                        variant="outlined"
                                        onClick={addData}
                                        sx={{
                                            textTransform: "none",
                                            borderRadius: "6.96px",
                                            fontWeight: 500,
                                            height: "28px",
                                            fontSize: "12px",
                                            color: "#A3A3A3",
                                            border: "none"
                                        }}
                                    >
                                        Cancel
                                    </Button>
                                    <Button
                                        variant="contained"
                                        startIcon={<svg width="5" height="8" viewBox="0 0 5 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M0 6.476V1.52467C0 1.36111 0.0542225 1.23044 0.162667 1.13267C0.270667 1.03489 0.396889 0.986 0.541334 0.986C0.586667 0.986 0.634 0.992222 0.683333 1.00467C0.732222 1.01667 0.779111 1.03511 0.824 1.06L4.71933 3.54867C4.802 3.60644 4.86422 3.67267 4.906 3.74733C4.94733 3.82156 4.968 3.90578 4.968 4C4.968 4.09422 4.94733 4.17844 4.906 4.25267C4.86467 4.32689 4.80244 4.39311 4.71933 4.45133L0.824 6.94C0.779111 6.96444 0.731778 6.98289 0.682 6.99533C0.632222 7.00778 0.584889 7.014 0.54 7.014C0.395111 7.014 0.268889 6.96511 0.161333 6.86733C0.0537775 6.76956 0 6.63911 0 6.476Z" fill="#A3A3A3" />
                                        </svg>
                                        }
                                        sx={{
                                            textTransform: "none",
                                            borderRadius: "6.96px",
                                            fontWeight: 500,
                                            height: "28px",
                                            bgcolor: "#404040",
                                            fontSize: "12px",
                                        }}
                                        onClick={onRun}
                                    >
                                        Run
                                    </Button>
                                </Stack>
                            </Box>

                            {/* ref={actualEditorHeightRef} */}
                            <Box sx={{
                                height: "30%", // or use a variable, or responsive value
                                position: "relative", // just in case
                                flex: 1,
                                ml: "-1rem"
                            }}>
                                <CustomEditor code={code} handleChange={handleChange} color={"#262626"} />
                            </Box>

                            <Box
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    backgroundColor: "#FFFFFF17",
                                    borderRadius: "8px",
                                    px: 2,
                                    py: 2,
                                    width: "100%",
                                    height: "48px",
                                }}
                            >
                                <svg
                                    width="16"
                                    height="16"
                                    viewBox="0 0 16 16"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                    style={{ marginRight: 3 }}
                                >
                                    <path
                                        d="M11.5637 10.3593C11.5637 11.3687 11.216 12.2278 10.5204 12.9367C9.82484 13.6456 8.97395 14 7.96773 14C6.96151 14 6.10862 13.6456 5.40907 12.9367C4.70951 12.2278 4.35929 11.3684 4.3584 10.3587V4.53867C4.3584 3.83333 4.60107 3.234 5.0864 2.74067C5.57084 2.24689 6.16595 2 6.87173 2C7.57751 2 8.17262 2.24667 8.65707 2.74C9.14151 3.23333 9.38395 3.83289 9.3844 4.53867V10.0513C9.3844 10.4424 9.24773 10.7796 8.9744 11.0627C8.70151 11.3458 8.36862 11.4873 7.97573 11.4873C7.58284 11.4873 7.24507 11.348 6.9624 11.0693C6.67973 10.7907 6.5384 10.4513 6.5384 10.0513V4.51267H7.20506V10.0513C7.20506 10.2642 7.27773 10.4456 7.42307 10.5953C7.56884 10.7456 7.74818 10.8207 7.96107 10.8207C8.17395 10.8207 8.35329 10.7456 8.49906 10.5953C8.64484 10.4451 8.71773 10.2638 8.71773 10.0513V4.526C8.71507 4.00778 8.53684 3.56844 8.18306 3.208C7.82973 2.84711 7.39262 2.66667 6.87173 2.66667C6.35484 2.66667 5.91795 2.84911 5.56107 3.214C5.20373 3.57889 5.02507 4.02044 5.02507 4.53867V10.3587C5.02284 11.1822 5.30795 11.8838 5.8804 12.4633C6.45329 13.0433 7.15084 13.3333 7.97307 13.3333C8.78329 13.3333 9.47218 13.0433 10.0397 12.4633C10.6073 11.8833 10.8933 11.182 10.8977 10.3593V4.51267H11.5644L11.5637 10.3593Z"
                                        fill="#A3A3A3"
                                    />
                                </svg>

                                <InputBase
                                    placeholder="Show all active users who logged in this week"
                                    sx={{
                                        flex: 1,
                                        color: "#fff",

                                        fontWeight: 400,
                                        fontSize: "11px",


                                        "::placeholder": {
                                            color: "#919191",
                                            opacity: 1,
                                        },
                                    }}
                                />

                                <Button
                                    variant="outlined"
                                    size="medium"
                                    sx={{
                                        color: "#ccc",
                                        borderColor: "#444",
                                        textTransform: "none",
                                        fontSize: "0.75rem",
                                        borderRadius: 1,
                                        mx: 3,
                                        px: 1.5,
                                        bgcolor: "#4F4F4F",
                                        height: "28px",
                                        "&:hover": {
                                            borderColor: "#666",
                                            backgroundColor: "#333",
                                        },
                                    }}
                                >
                                    GPT-4o
                                </Button>

                                <svg
                                    width="16"
                                    height="14"
                                    viewBox="0 0 16 14"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M1.56043 13.5217C1.26721 13.6394 0.98915 13.6156 0.726261 13.4502C0.463372 13.2848 0.332289 13.0443 0.333011 12.7287V8.45819L6.66618 7.00003L0.333011 5.54186V1.27136C0.333011 0.955028 0.464455 0.714528 0.727344 0.549861C0.990233 0.385195 1.26829 0.361 1.56151 0.477278L15.1162 6.18536C15.4701 6.34786 15.647 6.62086 15.647 7.00436C15.647 7.38714 15.4701 7.65725 15.1162 7.81469L1.56043 13.5217Z"
                                        fill="white"
                                    />
                                </svg>
                            </Box>
                        </Box>

                        {/* Bottom resize handle for editor */}
                        <Box
                            component="button"
                            sx={{
                                position: "absolute",
                                bottom: "-1rem",
                                cursor: "ns-resize",
                                background: "transparent",
                                border: "none",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                left: "50%",
                                transform: "translateX(-50%)",
                            }}
                            onMouseDown={handleEditorResizeBottom}
                        >
                            <svg
                                width="16"
                                height="7"
                                viewBox="0 0 16 7"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M4.365 3.38399L11.615 3.38399L8 6.86499L4.365 3.38399ZM6.99394e-08 0.99999L8.18643e-08 -9.72754e-06L16 -9.53674e-06L16 0.99999L6.99394e-08 0.99999Z"
                                    fill="#A3A3A3"
                                />
                            </svg>
                        </Box>
                    </Box>

                    {/* Results Section */}
                    {isResult && <Box
                        sx={{
                            overflow: "auto",
                            flex: 1,
                            height: "100%",
                            bgcolor: isDarkMode ? "#262626" : "#ffffff",
                            borderRadius: "16px",
                            boxShadow: isDarkMode
                                ? "none"
                                : "rgba(100, 100, 111, 0.2) 0px 7px 29px 0px",
                        }}
                    >
                        <BaseComponentNew />
                    </Box>}

                </Box>

                {/* Left resize handle for whole page */}
                <Box
                    component="button"
                    sx={{
                        position: "absolute",
                        height: "100%",
                        // width: "8px",
                        cursor: "ew-resize",
                        background: "transparent",
                        border: "none",
                        top: 0,
                        left: "-1rem",
                        zIndex: 10,
                        "&:hover": {
                            backgroundColor: "rgba(0, 0, 0, 0.05)",
                        },
                        "&:active": {
                            backgroundColor: "rgba(0, 0, 0, 0.1)",
                        },
                    }}
                    onMouseDown={handlePageResizeLeft}
                >
                    <svg width="7" height="16" viewBox="0 0 7 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M3.61577 11.635V4.385L0.134766 8L3.61577 11.635ZM5.99977 16H6.99977V0H5.99977V16Z" fill="#A3A3A3" />
                    </svg>

                </Box>

                {/* Right resize handle for whole page */}
                {isAiAssistent && <Box
                    component="button"
                    sx={{
                        position: "absolute",
                        height: "100%",

                        cursor: "grab",
                        background: "transparent",
                        border: "none",
                        top: 0,
                        right: "-1rem",
                        zIndex: 10,
                        "&:hover": {
                            backgroundColor: "rgba(0, 0, 0, 0.05)",
                        },
                        "&:active": {
                            backgroundColor: "rgba(0, 0, 0, 0.1)",
                        },
                    }}
                    onMouseDown={handlePageResizeRight}
                // onClick={() => setIsAiAssistent((prev) => !prev)}
                >
                    <svg width="7" height="16" viewBox="0 0 7 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M3.38423 11.635V4.385L6.86523 8L3.38423 11.635ZM1.00023 16H0.000234604V0H1.00023V16Z" fill="#A3A3A3" />
                    </svg>
                </Box>}

            </Box>
        </Box>
    )
}

export default SqlEditorComponent
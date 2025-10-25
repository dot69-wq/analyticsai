'use client';

import {
    Box,
    Button,
    Dialog,
    IconButton,
    Typography,
} from '@mui/material';
import React from 'react';

interface WorkflowCreatedDialogProps {
    open: boolean;
    onClose: () => void;
}

export default function WorkflowCreatedDialog({
    open,
    onClose,
}: WorkflowCreatedDialogProps) {

    return (
        <Dialog open={open} onClose={onClose} fullWidth
            maxWidth="md"
            BackdropProps={{
                sx: {
                    backgroundColor: 'rgba(0, 0, 0, 0.4)', // Lighter than default
                    backdropFilter: 'blur(2px)', // Optional: subtle blur
                },
            }}
            PaperProps={{
                elevation: 0,
                sx: {
                    bgcolor: "#313131",
                    boxShadow: "none",
                    '--Paper-shadow': 'none',
                    '--Paper-overlay': 'none',
                    py: 3,
                    px: 4,
                    borderRadius: "10px",
                    width: "485px",
                },
            }}>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Box display="flex" alignItems="center" gap={1}>
                    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <mask id="mask0_448_3433" style={{ maskType: "luminance" }} maskUnits="userSpaceOnUse" x="1" y="1" width="23" height="24">
                            <path d="M12.6706 2.11169L15.4438 4.1347L18.8769 4.12837L19.9311 7.39517L22.7122 9.40762L21.6453 12.6702L22.7122 15.9328L19.9311 17.9452L18.8769 21.212L15.4438 21.2057L12.6706 23.2287L9.89738 21.2057L6.46428 21.212L5.41002 17.9452L2.62891 15.9328L3.69584 12.6702L2.62891 9.40762L5.41002 7.39517L6.46428 4.12837L9.89738 4.1347L12.6706 2.11169Z" fill="white" stroke="white" strokeWidth="2.1117" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M8.97656 12.6702L11.6162 15.3098L16.8954 10.0306" stroke="black" strokeWidth="2.1117" strokeLinecap="round" strokeLinejoin="round" />
                        </mask>
                        <g mask="url(#mask0_448_3433)">
                            <path d="M0 0H25.3404V25.3404H0V0Z" fill="#5FBE78" />
                        </g>
                    </svg>


                    <Typography sx={{
                        fontWeight: 700,
                        fontSize: "16.78px"

                    }}>
                        Workflow Created Successfully
                    </Typography>

                </Box>
                <IconButton onClick={onClose} >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0.759261 13.3305L0.0117188 12.583L5.92448 6.67019L0.0117188 0.75743L0.759261 0.0098877L6.67202 5.92265L12.5848 0.0098877L13.3323 0.75743L7.41957 6.67019L13.3323 12.583L12.5848 13.3305L6.67202 7.41773L0.759261 13.3305Z" fill="white" />
                    </svg>

                </IconButton>
            </Box>

            <Box sx={{ my: 1, }}>
                <Typography sx={{
                    fontWeight: 700,
                    fontSize: "13px",
                    mb: 1
                }}>
                    Your workflow &quot;Daily_ETL_Pipeline&quot; has been created.
                </Typography>
                <Typography sx={{
                    fontWeight: 400,
                    fontSize: "12px",
                    color: "#C2C2C2",
                    mb: 1
                }}>
                    You can now view the workflow details, trigger a run, or return to the dashboard to manage more workflows.
                </Typography>
            </Box>

            <Box sx={{
                background: "#5FBE781F",

                borderRadius: "3px",
                p: 2.5

            }}>
                <Typography sx={{
                    fontWeight: 700,
                    fontSize: "12px",
                    mb: 1
                }}>
                    Owner: <span style={{
                        fontWeight: 400,
                        fontSize: "12px",
                    }}>alice@company.com </span>
                </Typography>

                <Typography sx={{
                    fontWeight: 700,
                    fontSize: "12px",
                    mb: 1
                }}>
                    Schedule: <span style={{
                        fontWeight: 400,
                        fontSize: "12px",
                    }}> Every day at 6:00 AM (Cron: 0 6 * * *)</span>
                </Typography>

                <Typography sx={{
                    fontWeight: 700,
                    fontSize: "12px"
                }}>
                    Environment: <span style={{
                        fontWeight: 400,
                        fontSize: "12px",
                    }}>Staging </span>
                </Typography>
            </Box>

            <Box sx={{ display: "flex", alignItems: "center", gap: 2, mt: 3 }}>
                <Button variant='contained' sx={{
                    height: "31px",
                    borderRadius: "3px", background: "#0098D1",
                    fontWeight: 500, fontSize: "12px", color: "#F5F5F5",
                    textTransform: "capitalize"

                }}>
                    View Workflow
                </Button>
                <Button variant='contained' sx={{
                    height: "31px", borderRadius: "3px", background: "#545454", fontWeight: 500, fontSize: "12px", color: "#F5F5F5",
                    textTransform: "capitalize"
                }}>
                    Cancel
                </Button>
            </Box>
        </Dialog >
    );
}

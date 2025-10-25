import { Autocomplete, Box, Button, Divider, TextField, Typography, useTheme } from '@mui/material'
import React from 'react'
import OverviewCard from './components/OverViewCard';
import ConfigPanel from './components/ConfigPanel';
import TaskFlow from './components/TaskFlow';
import EnvironmentInfoCard from './components/EnvironmentCard';
import NotificationsAlerts from './components/NotificationAlerts';
import WorkFlowVariables from './components/WorkFlowVariables';

const ViewWorkflowComponent = () => {

    const theme = useTheme();
    const isDarkMode = theme.palette.mode === "dark";

    return (
        <Box
            sx={{
                display: "flex",
                backgroundColor: "#262626",
                flexDirection: "column",
                m: "2rem",
                p: "1.5rem",
                borderRadius: "16px",
                height: "calc(100vh - 4rem)",
                overflowY: "auto"
            }}
        >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: "0.5rem" }}>
                    <svg width="20" height="17" viewBox="0 0 20 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1 7.308V13V1V7.308ZM11.577 15.231C11.937 15.231 12.245 15.103 12.501 14.847C12.757 14.5917 12.885 14.2837 12.885 13.923C12.885 13.563 12.757 13.255 12.501 12.999C12.245 12.7437 11.937 12.616 11.577 12.616C11.217 12.616 10.909 12.7437 10.653 12.999C10.397 13.2543 10.269 13.5623 10.269 13.923C10.269 14.2837 10.397 14.5917 10.653 14.847C10.909 15.1023 11.217 15.2303 11.577 15.231ZM17 7C17.36 7 17.668 6.872 17.924 6.616C18.18 6.36067 18.308 6.05267 18.308 5.692C18.308 5.332 18.18 5.024 17.924 4.768C17.6687 4.51267 17.3607 4.385 17 4.385C16.6393 4.385 16.3313 4.51267 16.076 4.768C15.82 5.024 15.692 5.332 15.692 5.692C15.692 6.052 15.82 6.36 16.076 6.616C16.332 6.872 16.64 7 17 7ZM3.5 5.5H8.77V4.5H3.5V5.5ZM3.5 9.5H8.77V8.5H3.5V9.5ZM1.616 14C1.15533 14 0.771 13.846 0.463 13.538C0.155 13.23 0.000666667 12.8453 0 12.384V1.616C0 1.15533 0.154333 0.771 0.463 0.463C0.771667 0.155 1.15567 0.000666667 1.615 0H16.385C16.845 0 17.229 0.154333 17.537 0.463C17.845 0.771667 17.9993 1.156 18 1.616H17C17 1.462 16.936 1.32067 16.808 1.192C16.68 1.06333 16.539 0.999333 16.385 1H1.615C1.46167 1 1.32067 1.064 1.192 1.192C1.06333 1.32 0.999333 1.46133 1 1.616V12.385C1 12.5383 1.064 12.6793 1.192 12.808C1.32 12.9367 1.461 13.0007 1.615 13H7.269V14H1.616ZM11.577 16.23C10.9363 16.23 10.3913 16.006 9.942 15.558C9.49333 15.1087 9.269 14.5637 9.269 13.923C9.269 13.363 9.44067 12.876 9.784 12.462C10.1267 12.0473 10.5577 11.785 11.077 11.675V9.308H16.5V7.94C15.9807 7.83 15.5497 7.568 15.207 7.154C14.8637 6.74 14.692 6.25267 14.692 5.692C14.692 5.05133 14.9167 4.50667 15.366 4.058C15.8147 3.60867 16.3593 3.384 17 3.384C17.6407 3.384 18.1857 3.60867 18.635 4.058C19.0843 4.50733 19.3087 5.052 19.308 5.692C19.308 6.252 19.1363 6.73933 18.793 7.154C18.4503 7.568 18.0193 7.83033 17.5 7.941V10.308H12.077V11.675C12.5963 11.7857 13.0273 12.048 13.37 12.462C13.7133 12.8753 13.885 13.3623 13.885 13.923C13.885 14.5643 13.6607 15.1093 13.212 15.558C12.7633 16.0067 12.2183 16.231 11.577 16.231" fill="white" />
                    </svg>

                    <Typography sx={{
                        fontWeight: 700,
                        fontSize: "16px",
                        mt: 0.5

                    }}>
                        View Workflow
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: "-0.25rem" }} >
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M7.7168 4.87352L12.5903 9.74704L7.7168 14.6206" stroke="#A3A3A3" strokeWidth="1.62451" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <Autocomplete
                            options={["Daily_ETL_Pipeline_", "Daily_ETL_Pipeline", "Daily_ETL_Pipeline|"]}
                            fullWidth
                            disableClearable
                            clearOnBlur={false}
                            popupIcon={
                                <svg
                                    width="8"
                                    height="6"
                                    viewBox="0 0 8 6"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M4.00053 5.031L0.0195312 1.05L0.550531 0.518997L4.00053 3.969L7.45053 0.518997L7.98153 1.05L4.00053 5.031Z"
                                        fill="white"
                                    />
                                </svg>
                            }
                            componentsProps={{
                                paper: {
                                    sx: {
                                        "& .MuiAutocomplete-option": {
                                            fontSize: "13.03px",
                                        },
                                        p: 0,
                                    },
                                },
                            }}
                            sx={{
                                "& .MuiAutocomplete-endAdornment": {
                                    right: 0, // ✅ This is where the fix belongs
                                },
                            }}
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    variant="outlined"
                                    size="small"
                                    placeholder="Select Workflow"
                                    sx={{
                                        borderRadius: "4px",
                                        minWidth: "10rem",

                                        "& .MuiOutlinedInput-root": {
                                            borderRadius: "4px",
                                            background: "transparent",
                                            paddingRight: 0,
                                            "&:hover fieldset": {
                                                border: "none",
                                            },
                                            "& fieldset": {
                                                border: "none",
                                            },
                                            "&.Mui-focused fieldset": {
                                                border: "none",
                                            },
                                        },
                                        "& .MuiInputLabel-root": {
                                            fontWeight: 400,
                                        },
                                        "& .MuiInputBase-input::placeholder": {
                                            fontSize: "13.03px",
                                        },
                                        "& .MuiInputBase-input": {
                                            fontSize: "13.03px",
                                            fontWeight: 400,
                                            paddingRight: "4px",
                                        },
                                        "& .MuiFormHelperText-root": {
                                            fontSize: "13.03px",
                                            marginLeft: 0,
                                            marginTop: "4px",
                                        },
                                    }}
                                />
                            )}
                        />

                    </Box>

                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: "0.5rem" }}>
                    <Button
                        variant="outlined"
                        startIcon={
                            <svg width="12" height="10" viewBox="0 0 12 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M0.667969 5H0.674636M0.667969 1H0.674636M0.667969 9H0.674636M3.33464 9H4.66797M3.33464 5H4.66797M3.33464 1H4.66797M7.33464 1H11.3346M7.33464 5H11.3346M7.33464 9H11.3346" stroke="white" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        }
                        sx={{
                            textTransform: "capitalize",
                            color: theme.palette.text.primary,
                            borderColor: isDarkMode ? "#0098D1" : "#e0e0e0",
                            backgroundColor: isDarkMode ? "#262626" : "#e0e0e0",
                            "&:hover": {
                                borderColor: isDarkMode ? "#505050" : "#d0d0d0",
                                backgroundColor: isDarkMode ? "#505050" : "#d0d0d0",
                            },
                            height: "24px",
                            border: "1px solid #0098D1",

                            fontWeight: 400,
                            fontSize: "11px"
                        }}
                    >
                        <span style={{ paddingTop: "3px", display: "inline-block" }}>Logs</span>

                    </Button>

                    <Button
                        variant="outlined"
                        startIcon={
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M6.0243 7.04562C5.91744 7.1525 5.83268 7.27939 5.77489 7.41904C5.7171 7.55869 5.68741 7.70837 5.6875 7.8595V9.47842H7.31652C7.62173 9.47842 7.91493 9.35709 8.13104 9.14099L12.9334 4.33606C13.0405 4.22923 13.1255 4.10233 13.1835 3.96261C13.2414 3.8229 13.2713 3.67313 13.2713 3.52186C13.2713 3.3706 13.2414 3.22083 13.1835 3.08111C13.1255 2.9414 13.0405 2.8145 12.9334 2.70767L12.4589 2.23311C12.352 2.12593 12.2251 2.04089 12.0853 1.98286C11.9456 1.92484 11.7957 1.89497 11.6444 1.89497C11.493 1.89497 11.3432 1.92484 11.2034 1.98286C11.0636 2.04089 10.9367 2.12593 10.8299 2.23311L6.0243 7.04562Z" stroke="white" strokeWidth="0.947842" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M13.2686 7.58284C13.2686 10.264 13.2686 11.6042 12.4358 12.4371C11.603 13.2699 10.2621 13.2699 7.58158 13.2699C4.90109 13.2699 3.56021 13.2699 2.72737 12.4371C1.89453 11.6042 1.89453 10.2633 1.89453 7.58284C1.89453 4.90235 1.89453 3.56147 2.72737 2.72863C3.56021 1.89579 4.90109 1.89579 7.58158 1.89579" stroke="white" strokeWidth="0.947842" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        }
                        sx={{
                            textTransform: "capitalize",
                            color: theme.palette.text.primary,
                            borderColor: isDarkMode ? "#0098D1" : "#e0e0e0",
                            backgroundColor: isDarkMode ? "#262626" : "#e0e0e0",
                            "&:hover": {
                                borderColor: isDarkMode ? "#505050" : "#d0d0d0",
                                backgroundColor: isDarkMode ? "#505050" : "#d0d0d0",
                            },
                            height: "24px",
                            border: "1px solid #0098D1",
                            fontWeight: 400,
                            fontSize: "11px"
                        }}
                    >
                        <span style={{ paddingTop: "3px", display: "inline-block" }}>Edit</span>

                    </Button>

                    <Button
                        variant="outlined"
                        startIcon={
                            <svg width="8" height="10" viewBox="0 0 8 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M0 9.66667H2.66667V0.333332H0V9.66667ZM5.33333 0.333332V9.66667H8V0.333332H5.33333Z" fill="white" />
                            </svg>
                        }
                        sx={{
                            textTransform: "capitalize",
                            color: theme.palette.text.primary,
                            borderColor: isDarkMode ? "#0098D1" : "#e0e0e0",
                            backgroundColor: isDarkMode ? "#262626" : "#e0e0e0",
                            "&:hover": {
                                borderColor: isDarkMode ? "#505050" : "#d0d0d0",
                                backgroundColor: isDarkMode ? "#505050" : "#d0d0d0",
                            },
                            height: "24px",
                            border: "1px solid #0098D1",
                            fontWeight: 400,
                            fontSize: "11px"
                        }}
                    >
                        <span style={{ paddingTop: "3px", display: "inline-block" }}>Pause</span>

                    </Button>

                    <Button
                        variant="contained"
                        startIcon={
                            <svg width="8" height="10" viewBox="0 0 8 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M0.332031 0.426666V9.76L7.66536 5.09333L0.332031 0.426666Z" fill="white" />
                            </svg>
                        }
                        sx={{
                            textTransform: "none",
                            height: "24px",
                            fontWeight: 400,
                            fontSize: "11px"
                        }}
                    >
                        <span style={{ paddingTop: "3px", display: "inline-block" }}>   Run Now</span>

                    </Button>
                </Box>
            </Box>

            <Divider sx={{ color: "#A3A3A3", mb: 2 }} />

            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Box sx={{ width: "70%" }}>
                    <OverviewCard />

                </Box>
                <Box sx={{ width: "30%" }}>
                    <ConfigPanel />
                </Box>
            </Box>

            <TaskFlow />

            <EnvironmentInfoCard />

            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
                <NotificationsAlerts />
                <WorkFlowVariables />
            </Box>

        </Box >
    )
}

export default ViewWorkflowComponent
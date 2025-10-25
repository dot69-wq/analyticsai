import { Box, Typography, Button, Autocomplete, TextField, useTheme, Divider } from '@mui/material'
import React, { useState } from 'react'
import DashboardSidebar from './Sidebar';
import Canvas from './Canvas';
import ConfigPanel from './ConfigPanel';


const CreatedDashboard = () => {

    const theme = useTheme();
    const isDarkMode = theme.palette.mode === "dark";

    const [isConfigPanel, setIsConfigPanel] = useState(false);

    const panelProps = {
        isConfigPanel,
        setIsConfigPanel
    }

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: "0.5rem" }}>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M9.5 4.183V0.817C9.5 0.579 9.578 0.383333 9.734 0.23C9.89 0.0766667 10.0833 0 10.314 0H15.194C15.4253 0 15.6173 0.0766667 15.77 0.23C15.9227 0.383333 15.9993 0.579 16 0.817V4.183C16 4.42167 15.922 4.61733 15.766 4.77C15.61 4.92333 15.4167 5 15.186 5H10.306C10.0753 5 9.88333 4.92333 9.73 4.77C9.57667 4.61667 9.5 4.421 9.5 4.183ZM0 7.2V0.8C0 0.573334 0.0780002 0.383333 0.234 0.23C0.39 0.0766667 0.583333 0 0.814 0H5.694C5.92533 0 6.11733 0.0766667 6.27 0.23C6.42267 0.383333 6.49933 0.573334 6.5 0.8V7.2C6.5 7.42667 6.422 7.61667 6.266 7.77C6.11 7.92333 5.91667 8 5.686 8H0.806C0.575334 8 0.383333 7.92333 0.23 7.77C0.0766667 7.61667 0 7.42667 0 7.2ZM9.5 15.2V8.8C9.5 8.57333 9.578 8.38333 9.734 8.23C9.89 8.07667 10.0833 8 10.314 8H15.194C15.4253 8 15.6173 8.07667 15.77 8.23C15.9227 8.38333 15.9993 8.57333 16 8.8V15.2C16 15.4267 15.922 15.6167 15.766 15.77C15.61 15.9233 15.4167 16 15.186 16H10.306C10.0753 16 9.88333 15.9233 9.73 15.77C9.57667 15.6167 9.5 15.4267 9.5 15.2ZM0 15.183V11.817C0 11.579 0.0780002 11.3833 0.234 11.23C0.39 11.0767 0.583333 11 0.814 11H5.694C5.92533 11 6.11733 11.0767 6.27 11.23C6.42267 11.3833 6.49933 11.579 6.5 11.817V15.183C6.5 15.4217 6.422 15.6173 6.266 15.77C6.11 15.9233 5.91667 16 5.686 16H0.806C0.575334 16 0.383333 15.9233 0.23 15.77C0.0766667 15.6167 0 15.421 0 15.183ZM1 7H5.5V1H1V7ZM10.5 15H15V9H10.5V15ZM10.5 4H15V1H10.5V4ZM1 15H5.5V12H1V15Z" fill="white" />
                    </svg>


                    <Typography sx={{
                        fontWeight: 700,
                        fontSize: "16px",
                        // mt: 0.5

                    }}>
                        Dashboards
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
                                    placeholder="Select Dashboard"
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
                    <Box sx={{ display: 'flex', }}>
                        <Button
                            variant="outlined"

                            sx={{
                                textTransform: "capitalize",
                                color: theme.palette.text.primary,
                                borderColor: isDarkMode ? "#0098D1" : "#e0e0e0",
                                backgroundColor: isDarkMode ? "transparent" : "#e0e0e0",
                                "&:hover": {
                                    borderColor: isDarkMode ? "#505050" : "#d0d0d0",
                                    backgroundColor: isDarkMode ? "#505050" : "#d0d0d0",
                                },
                                height: "31px",
                                minWidth: "31px",
                                border: "1px solid #0098D1",
                                fontWeight: 400,
                                fontSize: "11px",
                                borderRadius: "4px 0 0 4px",
                                p: 0,
                                px: 1
                            }}
                        >
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M11.332 1.33333C10.7765 1.33333 10.3043 1.52778 9.91537 1.91667C9.52648 2.30556 9.33203 2.77778 9.33203 3.33333C9.33203 3.4 9.3487 3.55556 9.38203 3.8L4.6987 6.53333C4.52092 6.36667 4.31536 6.236 4.08203 6.14133C3.8487 6.04667 3.5987 5.99956 3.33203 6C2.77648 6 2.30425 6.19445 1.91536 6.58333C1.52648 6.97222 1.33203 7.44445 1.33203 8C1.33203 8.55556 1.52648 9.02778 1.91536 9.41667C2.30425 9.80556 2.77648 10 3.33203 10C3.5987 10 3.8487 9.95267 4.08203 9.858C4.31536 9.76333 4.52092 9.63289 4.6987 9.46667L9.38203 12.2C9.35981 12.2778 9.34603 12.3527 9.3407 12.4247C9.33536 12.4967 9.33248 12.5773 9.33203 12.6667C9.33203 13.2222 9.52648 13.6944 9.91537 14.0833C10.3043 14.4722 10.7765 14.6667 11.332 14.6667C11.8876 14.6667 12.3598 14.4722 12.7487 14.0833C13.1376 13.6944 13.332 13.2222 13.332 12.6667C13.332 12.1111 13.1376 11.6389 12.7487 11.25C12.3598 10.8611 11.8876 10.6667 11.332 10.6667C11.0654 10.6667 10.8154 10.714 10.582 10.8087C10.3487 10.9033 10.1431 11.0338 9.96536 11.2L5.28203 8.46667C5.30425 8.38889 5.31825 8.31378 5.32403 8.24133C5.32981 8.16889 5.33248 8.08845 5.33203 8C5.33159 7.91156 5.32892 7.83089 5.32403 7.758C5.31914 7.68511 5.30514 7.61022 5.28203 7.53333L9.96536 4.8C10.1431 4.96667 10.3487 5.09711 10.582 5.19133C10.8154 5.28556 11.0654 5.33289 11.332 5.33333C11.8876 5.33333 12.3598 5.13889 12.7487 4.75C13.1376 4.36111 13.332 3.88889 13.332 3.33333C13.332 2.77778 13.1376 2.30556 12.7487 1.91667C12.3598 1.52778 11.8876 1.33333 11.332 1.33333Z" fill="white" />
                            </svg>

                        </Button>
                        <Button
                            variant="outlined"

                            sx={{
                                textTransform: "capitalize",
                                color: theme.palette.text.primary,
                                borderColor: isDarkMode ? "#0098D1" : "#e0e0e0",
                                backgroundColor: isDarkMode ? "transparent" : "#e0e0e0",
                                "&:hover": {
                                    borderColor: isDarkMode ? "#505050" : "#d0d0d0",
                                    backgroundColor: isDarkMode ? "#505050" : "#d0d0d0",
                                },
                                height: "31px",
                                minWidth: "31px",
                                border: "1px solid #0098D1",
                                fontWeight: 400,
                                fontSize: "11px",
                                borderRadius: "0 4px 4px 0",
                                p: 0,
                                px: 1
                            }}
                        >
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M7.33203 10.6667H8.66536V4.66667H10.6654L7.9987 1.33333L5.33203 4.66667H7.33203V10.6667Z" fill="white" />
                                <path d="M3.33333 14.6667H12.6667C13.402 14.6667 14 14.0687 14 13.3333V7.33333C14 6.598 13.402 6 12.6667 6H10V7.33333H12.6667V13.3333H3.33333V7.33333H6V6H3.33333C2.598 6 2 6.598 2 7.33333V13.3333C2 14.0687 2.598 14.6667 3.33333 14.6667Z" fill="white" />
                            </svg>
                        </Button>
                    </Box>

                    <Button
                        variant="outlined"
                        startIcon={
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M6.66667 14V8M2 8H14M3.6 2H12.4C12.8243 2 13.2313 2.16857 13.5314 2.46863C13.8314 2.76869 14 3.17565 14 3.6V12.4C14 12.8243 13.8314 13.2313 13.5314 13.5314C13.2313 13.8314 12.8243 14 12.4 14H3.6C3.17565 14 2.76869 13.8314 2.46863 13.5314C2.16857 13.2313 2 12.8243 2 12.4V3.6C2 3.38989 2.04139 3.18183 2.12179 2.98771C2.2022 2.79359 2.32006 2.6172 2.46863 2.46863C2.76869 2.16857 3.17565 2 3.6 2Z" stroke="white" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>

                        }
                        sx={{
                            textTransform: "capitalize",
                            color: theme.palette.text.primary,
                            borderColor: isDarkMode ? "#0098D1" : "#e0e0e0",
                            backgroundColor: isDarkMode ? "transparent" : "#e0e0e0",
                            "&:hover": {
                                borderColor: isDarkMode ? "#505050" : "#d0d0d0",
                                backgroundColor: isDarkMode ? "#505050" : "#d0d0d0",
                            },
                            height: "31px",
                            border: "1px solid #0098D1",
                            fontWeight: 400,
                            fontSize: "11px"
                        }}
                    >
                        <span style={{ paddingTop: "3px", display: "inline-block" }}>Preview</span>

                    </Button>

                    <Box sx={{ display: 'flex', }}>
                        <Button
                            variant="outlined"

                            sx={{
                                textTransform: "capitalize",
                                color: theme.palette.text.primary,
                                borderColor: isDarkMode ? "#0098D1" : "#e0e0e0",
                                backgroundColor: isDarkMode ? "transparent" : "#e0e0e0",
                                "&:hover": {
                                    borderColor: isDarkMode ? "#505050" : "#d0d0d0",
                                    backgroundColor: isDarkMode ? "#505050" : "#d0d0d0",
                                },
                                height: "31px",
                                minWidth: "31px",
                                border: "1px solid #0098D1",
                                fontWeight: 400,
                                fontSize: "11px",
                                borderRadius: "4px 0 0 4px",
                                p: 0,
                                px: 1
                            }}
                        >
                            <svg width="12" height="11" viewBox="0 0 12 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M0.998698 3.33333H7.9987C7.9987 3.33333 11.332 3.33333 11.332 6.47067C11.332 10 7.9987 10 7.9987 10H2.18936" stroke="white" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M3 5.66667L0.666667 3.33333L3 1" stroke="white" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>


                        </Button>
                        <Button
                            variant="outlined"

                            sx={{
                                textTransform: "capitalize",
                                color: theme.palette.text.primary,
                                borderColor: isDarkMode ? "#0098D1" : "#e0e0e0",
                                backgroundColor: isDarkMode ? "transparent" : "#e0e0e0",
                                "&:hover": {
                                    borderColor: isDarkMode ? "#505050" : "#d0d0d0",
                                    backgroundColor: isDarkMode ? "#505050" : "#d0d0d0",
                                },
                                height: "31px",
                                minWidth: "31px",
                                border: "1px solid #0098D1",
                                fontWeight: 400,
                                fontSize: "11px",
                                borderRadius: "0 4px 4px 0",
                                p: 0,
                                px: 1
                            }}
                        >
                            <svg width="12" height="11" viewBox="0 0 12 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M11.0013 3.33333H4.0013C4.0013 3.33333 0.667969 3.33333 0.667969 6.47067C0.667969 10 4.0013 10 4.0013 10H9.81064" stroke="white" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M9 5.66667L11.3333 3.33333L9 1" stroke="white" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>

                        </Button>
                    </Box>

                    <Button
                        variant="contained"
                        startIcon={
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M10.832 14V10.8233C10.8319 10.684 10.8042 10.5461 10.7507 10.4175C10.6972 10.2889 10.6188 10.172 10.5202 10.0737C10.4215 9.97539 10.3043 9.89749 10.1755 9.84446C10.0467 9.79143 9.90868 9.76432 9.76936 9.76467H6.22803C6.08872 9.76432 5.9507 9.79143 5.82188 9.84446C5.69305 9.89749 5.57594 9.97539 5.47725 10.0737C5.37855 10.172 5.3002 10.2889 5.24669 10.4175C5.19317 10.5461 5.16554 10.684 5.16536 10.8233V14M10.832 2.19V3.76467C10.8319 3.90398 10.8042 4.04189 10.7507 4.17052C10.6972 4.29914 10.6188 4.41596 10.5202 4.51428C10.4215 4.6126 10.3043 4.69051 10.1755 4.74354C10.0467 4.79657 9.90868 4.82368 9.76936 4.82333H6.22803C6.08872 4.82368 5.9507 4.79657 5.82188 4.74354C5.69305 4.69051 5.57594 4.6126 5.47725 4.51428C5.37855 4.41596 5.3002 4.29914 5.24669 4.17052C5.19317 4.04189 5.16554 3.90398 5.16536 3.76467V2M10.832 2.19C10.5556 2.06479 10.2555 2.00001 9.95203 2H5.16536M10.832 2.19C11.0614 2.294 11.2727 2.43933 11.4547 2.62L13.0427 4.20333C13.2399 4.39955 13.3964 4.63276 13.5032 4.88959C13.6101 5.14642 13.6652 5.42183 13.6654 5.7V11.8813C13.6652 12.16 13.6101 12.4359 13.5032 12.6933C13.3963 12.9507 13.2396 13.1844 13.0423 13.3812C12.845 13.578 12.6108 13.7339 12.3531 13.8401C12.0955 13.9463 11.8194 14.0006 11.5407 14H4.45736C4.17868 14.0007 3.9026 13.9464 3.6449 13.8403C3.3872 13.7342 3.15296 13.5784 2.95556 13.3817C2.75816 13.1849 2.60148 12.9512 2.49449 12.6939C2.3875 12.4366 2.33229 12.1607 2.33203 11.882V4.11733C2.33238 3.83871 2.38765 3.56288 2.49468 3.30563C2.60171 3.04838 2.7584 2.81475 2.95579 2.6181C3.15318 2.42145 3.3874 2.26565 3.64505 2.15959C3.90271 2.05353 4.17874 1.9993 4.45736 2H5.16536" stroke="white" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>

                        }
                        sx={{
                            textTransform: "none",
                            height: "31px",
                            fontWeight: 400,
                            fontSize: "11px",
                            bgcolor: "#0098D1"
                        }}
                    >
                        <span style={{ paddingTop: "3px", display: "inline-block" }}>   Save</span>

                    </Button>
                </Box>
            </Box>
            <Divider sx={{ color: "#A3A3A3", mb: 2 }} />
            <Box sx={{
                display: "flex",
                gap: 1.5,
                height: "calc(100vh - 7.78rem)",
            }}>
                <DashboardSidebar />
                <Canvas {...panelProps} />
                {isConfigPanel && <ConfigPanel {...panelProps} />}
            </Box>

        </Box >
    )
}

export default CreatedDashboard
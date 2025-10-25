import { Box, Typography, Button, Autocomplete, TextField, Divider } from '@mui/material'
import React, { useState } from 'react'
import DashboardSidebar from './Sidebar';
import Canvas from './Canvas';
import ConfigPanel from './ConfigPanel';

const CreatedChart = () => {

    const [chartType, setChartType] = useState("");

    const typeProps = {
        chartType,
        setChartType
    }

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: "0.5rem" }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M3 3V19C3 19.5304 3.21071 20.0391 3.58579 20.4142C3.96086 20.7893 4.46957 21 5 21H21" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M19 9L14 14L10 10L7 13" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>

                    <Typography sx={{
                        fontWeight: 700,
                        fontSize: "16px",
                        // mt: 0.5

                    }}>
                        Chart Builder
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
                                    placeholder="Select Chart"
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
                        variant="contained"
                        startIcon={
                            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M4.33203 5.66667H0.9987C0.809811 5.66667 0.651589 5.60267 0.524034 5.47467C0.396478 5.34667 0.332478 5.18845 0.332034 5C0.331589 4.81156 0.395589 4.65333 0.524034 4.52533C0.652478 4.39733 0.8107 4.33333 0.9987 4.33333H4.33203V1C4.33203 0.811112 4.39603 0.65289 4.52403 0.525334C4.65203 0.397779 4.81026 0.333779 4.9987 0.333334C5.18714 0.33289 5.34559 0.39689 5.47403 0.525334C5.60248 0.653779 5.66626 0.812001 5.66537 1V4.33333H8.9987C9.18759 4.33333 9.34603 4.39733 9.47403 4.52533C9.60203 4.65333 9.66581 4.81156 9.66537 5C9.66492 5.18845 9.60092 5.34689 9.47337 5.47533C9.34581 5.60378 9.18759 5.66756 8.9987 5.66667H5.66537V9C5.66537 9.18889 5.60137 9.34733 5.47337 9.47533C5.34537 9.60333 5.18714 9.66711 4.9987 9.66667C4.81026 9.66622 4.65203 9.60222 4.52403 9.47467C4.39603 9.34711 4.33203 9.18889 4.33203 9V5.66667Z" fill="white" />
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
                        <span style={{ paddingTop: "3px", display: "inline-block" }}>   Add Data</span>

                    </Button>
                </Box>
            </Box>
            <Divider sx={{ color: "#A3A3A3", mb: 2 }} />
            <Box sx={{
                display: "flex",
                gap: 1.5,
                height: "calc(100vh - 7.78rem)",
            }}>
                <DashboardSidebar {...typeProps} />
                <Canvas {...typeProps} />
                <ConfigPanel />
            </Box>

        </Box >
    )
}

export default CreatedChart
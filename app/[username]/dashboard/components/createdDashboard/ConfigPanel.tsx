"use client";
import { CloseOutlined } from '@mui/icons-material';
import { Autocomplete, Box, TextField, Typography } from '@mui/material'
import { motion } from 'framer-motion';
import React from 'react'


interface configPanelType {
    setIsConfigPanel: React.Dispatch<React.SetStateAction<boolean>>;
}

const ConfigPanel = (props: configPanelType) => {
    const { setIsConfigPanel } = props;
    const [backgroundColor, setBackgroundColor] = React.useState("#ffffff");

    return (
        <motion.div
            initial={{ x: 100, opacity: 0 }} // Starts from right (x:100) and invisible
            animate={{ x: 0, opacity: 1 }}   // Moves to center (x:0) and fades in
            transition={{
                type: "spring", // Spring animation for bouncy effect
                stiffness: 100,
                damping: 10,
                duration: 0.5    // Adjust timing as needed
            }}
            style={{
                backgroundColor: "#262626",
                padding: "1rem 1.25rem",
                borderRadius: "16px",
                // margin: "1rem 0 1rem 1rem",
                height: "100%",
                width: "25%",
                overflowY: "auto"
            }}
        >
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <Typography sx={{
                    fontWeight: 700,
                    fontSize: "13px",
                    color: "#f5f5f5",
                }}>
                    Config Panel
                </Typography>
                <Box onClick={() => setIsConfigPanel(false)} >
                    <CloseOutlined sx={{ fontSize: "14px" }} />
                </Box>

            </Box>


            <Box sx={{ mt: 3 }}>
                <Typography sx={{
                    fontWeight: 400,
                    fontSize: "11px",
                    mb: 1
                }}> Chart Settings</Typography>

                <Box sx={{
                    width: "100%",
                    height: 28,
                    borderRadius: "3px",
                    bgcolor: "#404040",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    px: 1,
                    mb: 1
                }}>

                    <Typography sx={{
                        fontWeight: 700,
                        fontSize: "11px",
                        color: "#f5f5f5f"
                    }}>
                        Title
                    </Typography>

                    <Typography sx={{
                        fontWeight: 400,
                        fontSize: "11px",
                        color: "#f5f5f5f"
                    }}>
                        Region-wise Sales
                    </Typography>

                </Box>

                <Box sx={{
                    width: "100%",
                    height: 28,
                    borderRadius: "3px",
                    bgcolor: "#404040",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    px: 1,
                    mb: 1
                }}>

                    <Typography sx={{
                        fontWeight: 700,
                        fontSize: "11px",
                        color: "#f5f5f5f"
                    }}>
                        Show Border
                    </Typography>

                    <Autocomplete
                        options={["Yes", "No"]}
                        disableClearable
                        clearOnBlur={false}
                        value='Yes'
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
                                        fontSize: "11px",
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
                                    width: "4rem",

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
                                        fontSize: "11px",
                                    },
                                    "& .MuiInputBase-input": {
                                        fontSize: "11px",
                                        fontWeight: 400,
                                        paddingRight: "4px",
                                    },
                                    "& .MuiFormHelperText-root": {
                                        fontSize: "11px",
                                        marginLeft: 0,
                                        marginTop: "4px",
                                    },
                                }}
                            />
                        )}
                    />

                </Box>

                <Box sx={{
                    width: "100%",
                    height: 28,
                    borderRadius: "3px",
                    bgcolor: "#404040",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    px: 1,
                    mb: 1
                }}>

                    <Typography sx={{
                        fontWeight: 700,
                        fontSize: "11px",
                        color: "#f5f5f5f"
                    }}>
                        Background Color
                    </Typography>

                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                        <Typography sx={{
                            fontWeight: 400,
                            fontSize: "11px",
                        }}>{backgroundColor}</Typography>
                        <TextField
                            type="color"
                            value={backgroundColor}
                            onChange={(e) => setBackgroundColor(e.target.value)}
                            size="small"
                            InputLabelProps={{ shrink: true }}
                            sx={{

                                "& .MuiInputBase-input": {
                                    p: 0.5,
                                    height: 12,
                                },
                                "& .MuiInputBase-root": {
                                    bgcolor: "#2c2c2c",
                                    color: "white",
                                },
                                "& .MuiInputLabel-root": {
                                    color: "gray",
                                },
                            }}
                        />
                    </Box>

                </Box>
            </Box>

            <Box sx={{ mt: 3 }}>
                <Typography sx={{
                    fontWeight: 400,
                    fontSize: "11px",
                    mb: 1
                }}>Interactivity</Typography>



                <Box sx={{
                    width: "100%",
                    height: 28,
                    borderRadius: "3px",
                    bgcolor: "#404040",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    px: 1,
                    mb: 1
                }}>

                    <Typography sx={{
                        fontWeight: 700,
                        fontSize: "11px",
                        color: "#f5f5f5f"
                    }}>
                        Allow Drilldown
                    </Typography>

                    <Autocomplete
                        options={["Yes", "No"]}
                        disableClearable
                        clearOnBlur={false}
                        value='Yes'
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
                                        fontSize: "11px",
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
                                    width: "4rem",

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
                                        fontSize: "11px",
                                    },
                                    "& .MuiInputBase-input": {
                                        fontSize: "11px",
                                        fontWeight: 400,
                                        paddingRight: "4px",
                                    },
                                    "& .MuiFormHelperText-root": {
                                        fontSize: "11px",
                                        marginLeft: 0,
                                        marginTop: "4px",
                                    },
                                }}
                            />
                        )}
                    />

                </Box>

                <Box sx={{
                    width: "100%",
                    height: 28,
                    borderRadius: "3px",
                    bgcolor: "#404040",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    px: 1,
                    mb: 1
                }}>

                    <Typography sx={{
                        fontWeight: 700,
                        fontSize: "11px",
                        color: "#f5f5f5f"
                    }}>
                        Filter Other Charts on Click
                    </Typography>

                    <Autocomplete
                        options={["Yes", "No"]}
                        disableClearable
                        clearOnBlur={false}
                        value='Yes'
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
                                        fontSize: "11px",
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
                                    width: "4rem",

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
                                        fontSize: "11px",
                                    },
                                    "& .MuiInputBase-input": {
                                        fontSize: "11px",
                                        fontWeight: 400,
                                        paddingRight: "4px",
                                    },
                                    "& .MuiFormHelperText-root": {
                                        fontSize: "11px",
                                        marginLeft: 0,
                                        marginTop: "4px",
                                    },
                                }}
                            />
                        )}
                    />

                </Box>

            </Box>

        </motion.div>
    )
}

export default ConfigPanel
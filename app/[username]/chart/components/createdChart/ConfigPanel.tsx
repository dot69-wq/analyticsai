import { Autocomplete, Box, Divider, styled, Switch, SwitchProps, TextField, Typography } from '@mui/material'
import React from 'react'

const IOSSwitch = styled((props: SwitchProps) => (
    <Switch focusVisibleClassName=".Mui-focusVisible" disableRipple {...props} />
))(({ theme }) => ({
    width: 36,
    height: 20,
    padding: 0,
    "& .MuiSwitch-switchBase": {
        padding: 0,
        margin: 2,
        transitionDuration: "300ms",
        "&.Mui-checked": {
            transform: "translateX(16px)",
            color: "#fff",
            "& + .MuiSwitch-track": {
                backgroundColor: "#00ADED",
                opacity: 1,
                border: 0,
            },
            "&.Mui-disabled + .MuiSwitch-track": {
                opacity: 0.5,
            },
        },
        "&.Mui-focusVisible .MuiSwitch-thumb": {
            color: "#00ADED",
            border: "6px solid #fff",
        },
        "&.Mui-disabled .MuiSwitch-thumb": {
            color: theme.palette.grey[100],
        },
        "&.Mui-disabled + .MuiSwitch-track": {
            opacity: 0.7,
        },
    },
    "& .MuiSwitch-thumb": {
        boxSizing: "border-box",
        width: 16,
        height: 16,
        color: theme.palette.mode === "dark" ? "#000" : "#000",
    },
    "& .MuiSwitch-track": {
        borderRadius: 26 / 2,
        backgroundColor: theme.palette.mode === "dark" ? "#777676" : "#E9E9EA",
        opacity: 1,
        transition: theme.transitions.create(["background-color"], {
            duration: 500,
        }),
    },
}));


const ConfigPanel = () => {

    return (
        <Box
            sx={{
                bgcolor: "#262626",
                px: 2,
                py: 2.5,
                borderRadius: "16px",
                // margin: "1rem 0 1rem 1rem",
                height: "100%",
                width: "25%",
                overflowY: "auto"
            }}
        >

            <Typography sx={{
                fontWeight: 700,
                fontSize: "13px",
                color: "#f5f5f5",
            }}>
                Style & Advanced Options
            </Typography>

            <Box sx={{ mt: 3 }}>
                <Typography sx={{
                    fontWeight: 400,
                    fontSize: "11px",
                    mb: 1
                }}>Chart Style</Typography>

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
                        Chart Size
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
                        Orientation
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
                        Bar Width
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

                <Box sx={{ mt: 2 }}>
                    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 2 }}>
                        <Box sx={{ width: "50%", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                            <Typography
                                sx={{
                                    color: "#f5f5f5",
                                    fontSize: "11px",
                                    fontWeight: 400,
                                }}
                            >
                                Show Legend
                            </Typography>
                            <IOSSwitch
                                sx={{ ml: 1.5 }}
                            />
                        </Box>
                        <Box sx={{ width: "50%", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                            <Typography
                                sx={{
                                    color: "#f5f5f5",
                                    fontSize: "11px",
                                    fontWeight: 400,
                                }}
                            >
                                Axis Titles
                            </Typography>
                            <IOSSwitch
                                sx={{ ml: 1.5 }}
                            />
                        </Box>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 2, mt: 1 }}>
                        <Box sx={{ width: "50%", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                            <Typography
                                sx={{
                                    color: "#f5f5f5",
                                    fontSize: "11px",
                                    fontWeight: 400,
                                }}
                            >
                                Data Labels
                            </Typography>
                            <IOSSwitch
                                sx={{ ml: 1.5 }}
                            />
                        </Box>
                        <Box sx={{ width: "50%" }} />
                    </Box>
                </Box>


            </Box>

            <Divider sx={{ my: 2.5 }} />

            <Box sx={{}}>
                <Typography sx={{
                    fontWeight: 400,
                    fontSize: "11px",
                    mb: 1
                }}>Colors</Typography>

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
                        Theme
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
                        Palette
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

            <Divider sx={{ my: 2.5 }} />

            <Box sx={{}}>
                <Typography sx={{
                    fontWeight: 400,
                    fontSize: "11px",
                    mb: 1
                }}>Fonts & Number Format</Typography>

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
                        Title Font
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
                        Size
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
                        Value Format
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

            <Divider sx={{ my: 2.5 }} />

            <Box>
                <Box sx={{ display: "flex", gap: 1 }}>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M9.99869 6.00003L7.33203 5.00003L9.99869 3.99903L10.9987 1.33337L11.9996 3.99903L14.6653 5.00003L11.9996 6.00003L10.9987 8.66669L9.99869 6.00003ZM4.66534 11.3334L1.33203 10L4.66534 8.66669L5.99869 5.33337L7.33203 8.66669L10.6653 10L7.33203 11.3334L5.99869 14.6667L4.66534 11.3334Z" fill="white" />
                    </svg>
                    <Typography sx={{
                        fontWeight: 500,
                        fontSize: "12px",
                        color: "#f5f5f5"
                    }}>
                        Ai Assitant
                    </Typography>
                </Box>
                <Box sx={{ bgcolor: "#404040", width: "100%", height: "157px", borderRadius: "3px", mt: 1 }}>

                </Box>
            </Box>

        </Box >
    )
}

export default ConfigPanel
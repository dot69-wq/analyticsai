import React from "react";
import {
    Autocomplete,
    Box,
    Divider,
    TextField,
    Typography,
} from "@mui/material";

interface sidebarType {
    chartType: string;
    setChartType: React.Dispatch<React.SetStateAction<string>>;
}

const DashboardSidebar = (props: sidebarType) => {
    const { chartType,
        setChartType } = props;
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
                mb: "8px"
            }}>
                Chart Setup & Fields
            </Typography>

            <Box sx={{ mt: 2.5 }}>
                <Typography sx={{
                    fontWeight: 400,
                    fontSize: "11px",
                    mb: 1
                }}>Chart Type</Typography>
                <Box sx={{
                    width: "100%",
                    height: 36,
                    borderRadius: "3px",
                    bgcolor: "#404040",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    px: 1
                }}>


                    {chartType === "Line" && <svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="21" height="21" fill="#373737" />
                        <path d="M4.34375 4.34526V16.6556C4.34375 16.8477 4.42004 17.0318 4.55585 17.1676C4.69165 17.3035 4.87583 17.3797 5.06789 17.3797H17.3782V15.9315H5.79203V4.34526H4.34375Z" fill="#848484" />
                        <path d="M13.2462 12.8228C13.382 12.9585 13.5662 13.0348 13.7582 13.0348C13.9502 13.0348 14.1344 12.9585 14.2702 12.8228L17.8909 9.20206L16.8669 8.17813L13.7582 11.2869L12.0977 9.62641C11.9619 9.49065 11.7778 9.41439 11.5858 9.41439C11.3938 9.41439 11.2096 9.49065 11.0738 9.62641L7.45312 13.2471L8.47706 14.271L11.5858 11.1623L13.2462 12.8228Z" fill="#848484" />
                    </svg>}
                    {
                        chartType === "Bar" && <svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect width="21" height="21" fill="#373737" />
                            <path d="M3.62109 17.3793V15.931H18.1039V17.3793H3.62109ZM4.34523 15.2069V10.1379H6.51765V15.2069H4.34523ZM7.96592 15.2069V6.51725H10.1383V15.2069H7.96592ZM11.5866 15.2069V8.68966H13.759V15.2069H11.5866ZM15.2073 15.2069V4.34483H17.3797V15.2069H15.2073Z" fill="#848484" />
                        </svg>
                    }
                    {
                        chartType === "Pie" && <svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect width="21" height="21" fill="#373737" />
                            <path fillRule="evenodd" clipRule="evenodd" d="M11.4044 3.25906H11.9475C13.6759 3.25906 15.3336 3.9457 16.5559 5.16792C17.7781 6.39014 18.4647 8.04783 18.4647 9.77631V10.3194H11.4044V3.25906ZM10.3149 3.25906V11.4089H18.4658L18.368 12.0345C18.0709 13.9236 17.0727 15.6313 15.5724 16.817C14.0721 18.0028 12.18 18.5795 10.2734 18.4321C8.36681 18.2848 6.58579 17.4243 5.28549 16.0221C3.9852 14.6199 3.26118 12.7791 3.25781 10.8669C3.25816 9.05367 3.90646 7.30029 5.08576 5.92301C6.26506 4.54573 7.89773 3.63523 9.68924 3.35574L10.3149 3.25906ZM9.22869 11.7749V4.55817C8.09795 4.85119 7.06674 5.44273 6.24297 6.27089C5.4192 7.09904 4.83315 8.13338 4.54613 9.26566C4.25912 10.3979 4.2817 11.5866 4.6115 12.7071C4.94131 13.8277 5.56622 14.839 6.42085 15.6353L9.22869 11.7749ZM7.27678 16.3077C8.14271 16.8773 9.13201 17.2321 10.1626 17.3427C11.1931 17.4534 12.2352 17.3166 13.2023 16.9438C14.1694 16.5711 15.0337 15.973 15.7233 15.1993C16.413 14.4256 16.9082 13.4985 17.1678 12.4951H10.0488L7.27678 16.3077Z" fill="#848484" />
                        </svg>
                    }


                    <Autocomplete
                        options={["Bar", "Line", "Pie"]}
                        value={chartType}
                        onChange={(_, val) => { setChartType(val) }}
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
                                    width: "100%",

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

            <Divider sx={{ my: 2.5 }} />

            <Box >
                <Typography sx={{
                    fontWeight: 400,
                    fontSize: "11px",
                    mb: 1
                }}>X-Axis</Typography>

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
                        Dimension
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
                        Sort By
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
                        Grouping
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

            <Box sx={{ mt: 3 }}>
                <Typography sx={{
                    fontWeight: 400,
                    fontSize: "11px",
                    mb: 1
                }}>Y-Axis</Typography>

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
                        Sales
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
                        Profit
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

            <Box sx={{ mt: 3 }}>
                <Typography sx={{
                    fontWeight: 400,
                    fontSize: "11px",
                    mb: 1
                }}>Split By</Typography>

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
                        Optional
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

            <Box sx={{ mt: 3 }}>
                <Typography sx={{
                    fontWeight: 400,
                    fontSize: "11px",
                    mb: 1
                }}>Color By</Typography>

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
                        Optional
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

            <Box sx={{ mt: 3 }}>
                <Typography sx={{
                    fontWeight: 400,
                    fontSize: "11px",
                    mb: 1
                }}>Filters</Typography>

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
                        Date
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
                        Region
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
                        Category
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

        </Box >
    );
};

export default DashboardSidebar;

'use client';

import React from 'react';
import {
    Dialog,
    Box,
    TextField,
    Button,
    IconButton,
    Typography,
    Autocomplete,
    Grid,
    useTheme
} from '@mui/material';
import { headerCss } from '../../connection/snowflake/MainComponent';

interface AddTaskModalProps {
    open: boolean;
    onClose: () => void;
    setIsCreated: React.Dispatch<React.SetStateAction<boolean>>
}

const AddTaskModal: React.FC<AddTaskModalProps> = (props: AddTaskModalProps) => {
    const { open, onClose, setIsCreated } = props;
    const theme = useTheme();
    const isDarkMode = theme.palette.mode === "dark";
    return (
        <Dialog open={open} onClose={onClose} fullWidth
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
                    width: "660px",
                },
            }}
        >
            <Box sx={{ display: "flex", alignItems: "center", width: "100%", justifyContent: "space-between" }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M3 3V19C3 19.5304 3.21071 20.0391 3.58579 20.4142C3.96086 20.7893 4.46957 21 5 21H21" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M19 9L14 14L10 10L7 13" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>

                    <Typography sx={{
                        fontWeight: 700,
                        fontSize: "16.78px"
                    }}>Create New Chart Collection</Typography>

                </Box>

                <IconButton onClick={onClose}>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0.757308 13.3305L0.00976562 12.583L5.92253 6.67019L0.00976562 0.75743L0.757308 0.0098877L6.67007 5.92265L12.5828 0.0098877L13.3304 0.75743L7.41761 6.67019L13.3304 12.583L12.5828 13.3305L6.67007 7.41773L0.757308 13.3305Z" fill="white" />
                    </svg>

                </IconButton>
            </Box>

            <Grid container columnSpacing={2} rowSpacing={0} mt={2}>
                <Grid item xs={5}>
                    <Box sx={{ mb: 1 }}>
                        <Typography
                            sx={{
                                ...headerCss,
                                color: "#C2C2C2",
                                mb: 1,
                            }}
                        >
                            Collection Name
                        </Typography>

                        <TextField
                            fullWidth
                            variant="outlined"
                            // value={formData?.port || ""}
                            // disabled={isDisabled}
                            // onChange={handleChange}
                            name="Description"
                            //error={errors.port}
                            // helperText={errors.port ? "port is required" : ""}
                            placeholder="Collection Name"
                            autoComplete="off"
                            InputProps={{
                                disableUnderline: true,
                                style: {
                                    backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                                    color: theme.palette.text.primary,
                                    borderRadius: "3px",
                                    height: "36px",
                                    // border: errors.port ? "1px solid #FF6A55" : "none",
                                },
                            }}
                            sx={{
                                input: {
                                    color: theme.palette.text.primary,
                                    fontSize: "12px",
                                },
                                "& .MuiFilledInput-input": {
                                    padding: { xs: "3px 12px", sm: "3px 15px" },
                                },
                                "& .MuiInputBase-root": {
                                    height: { xs: "32px", sm: "36px" },
                                },
                                "&::placeholder": {
                                    color: isDarkMode ? "#a0a0a0" : "#606060",
                                    fontSize: "12px",
                                },
                                "& .MuiOutlinedInput-root": {
                                    borderRadius: "4px",
                                    backgroundColor: isDarkMode
                                        ? "#404040"
                                        : "#e0e0e0",
                                    "&:hover fieldset": {
                                        border: "none",
                                    },
                                    "& fieldset": {
                                        border: "none", // This removes the border completely
                                    },
                                    "&.Mui-focused fieldset": {
                                        border: "none",
                                    },
                                    "& .MuiInputBase-input::placeholder": {
                                        fontSize: "12px",
                                        // color: errors.port ? "#FF6A55" : undefined, // Red when error, default otherwise
                                        // opacity: errors.port ? 1 : 0.6, // Make it more visible when error
                                    },
                                },
                            }}
                        />
                    </Box>
                </Grid>

                <Grid item xs={7} sm={7}>
                    <Box sx={{ mb: 1 }}>
                        <Typography
                            sx={{
                                ...headerCss,
                                color: "#C2C2C2",
                                mb: 1,
                            }}
                        >
                            Description
                        </Typography>
                        <TextField
                            fullWidth
                            variant="outlined"
                            // value={formData?.port || ""}
                            // disabled={isDisabled}
                            // onChange={handleChange}
                            name="Description"
                            //error={errors.port}
                            // helperText={errors.port ? "port is required" : ""}
                            placeholder="Collection Name"
                            autoComplete="off"
                            InputProps={{
                                disableUnderline: true,
                                style: {
                                    backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                                    color: theme.palette.text.primary,
                                    borderRadius: "3px",
                                    height: "36px",
                                    // border: errors.port ? "1px solid #FF6A55" : "none",
                                },
                            }}
                            sx={{
                                input: {
                                    color: theme.palette.text.primary,
                                    fontSize: "12px",
                                },
                                "& .MuiFilledInput-input": {
                                    padding: { xs: "3px 12px", sm: "3px 15px" },
                                },
                                "& .MuiInputBase-root": {
                                    height: { xs: "32px", sm: "36px" },
                                },
                                "&::placeholder": {
                                    color: isDarkMode ? "#a0a0a0" : "#606060",
                                    fontSize: "12px",
                                },
                                "& .MuiOutlinedInput-root": {
                                    borderRadius: "4px",
                                    backgroundColor: isDarkMode
                                        ? "#404040"
                                        : "#e0e0e0",
                                    "&:hover fieldset": {
                                        border: "none",
                                    },
                                    "& fieldset": {
                                        border: "none", // This removes the border completely
                                    },
                                    "&.Mui-focused fieldset": {
                                        border: "none",
                                    },
                                    "& .MuiInputBase-input::placeholder": {
                                        fontSize: "12px",
                                        // color: errors.port ? "#FF6A55" : undefined, // Red when error, default otherwise
                                        // opacity: errors.port ? 1 : 0.6, // Make it more visible when error
                                    },
                                },
                            }}
                        />

                    </Box>
                </Grid>
            </Grid>

            <Grid container columnSpacing={2} rowSpacing={0} mt={1}>
                <Grid item xs={5} sm={5}>
                    <Box sx={{ mb: 1 }}>
                        <Typography
                            sx={{
                                ...headerCss,
                                color: "#C2C2C2",
                                mb: 1,
                            }}
                        >
                            Business Domain
                        </Typography>
                        <Autocomplete
                            // value={input.apiName}
                            options={["SQL", "Claude", "xAI"]}
                            fullWidth
                            // onChange={(_, value) =>
                            //   handleInputChange(index, "apiName", value || "")
                            // }
                            disableClearable // This removes the clear (X) button
                            clearOnBlur={false} // Prevents clearing the input on blur
                            popupIcon={<svg width="8" height="6" viewBox="0 0 8 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M4.00053 5.031L0.0195312 1.05L0.550531 0.518997L4.00053 3.969L7.45053 0.518997L7.98153 1.05L4.00053 5.031Z" fill={"white"} />
                            </svg>
                            }
                            componentsProps={{
                                paper: {
                                    sx: {
                                        "& .MuiAutocomplete-option": {
                                            fontSize: "12px", // Set your desired font size
                                        },
                                    },
                                },
                            }}
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    variant="outlined"
                                    size="small"
                                    placeholder="Target Database"
                                    // error={input.hasError && !input.apiName}
                                    // helperText={
                                    //   input.hasError && !input.apiName && !isBelow1300
                                    //     ? "api name is required"
                                    //     : ""
                                    // }

                                    sx={{
                                        "& .MuiOutlinedInput-root": {
                                            borderRadius: "4px",
                                            backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                                            paddingTop: "2px",
                                            paddingBottom: "2px",
                                            height: "36px", // Decrease input box height
                                            "&:hover fieldset": { border: "none" },
                                            "& fieldset": { border: "none" },
                                            "&.Mui-focused fieldset": { border: "none" },
                                        },
                                        "& .MuiInputBase-input": {
                                            fontSize: "12px",
                                            fontWeight: 400,
                                            padding: "0px", // Controls internal input height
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
                </Grid>

                <Grid item xs={7} sm={7}>
                    <Box sx={{ mb: 1 }}>
                        <Typography
                            sx={{
                                ...headerCss,
                                color: "#C2C2C2",
                                mb: 1,
                            }}
                        >
                            Tags: <span style={{ fontSize: "9px" }}>(optional)</span>
                        </Typography>
                        <Autocomplete
                            multiple
                            options={["OpenAI", "Claude", "xAI"]}
                            fullWidth
                            disableClearable
                            clearOnBlur={false}
                            popupIcon={
                                <svg width="8" height="6" viewBox="0 0 8 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M4.00053 5.031L0.0195312 1.05L0.550531 0.518997L4.00053 3.969L7.45053 0.518997L7.98153 1.05L4.00053 5.031Z"
                                        fill={"white"}
                                    />
                                </svg>
                            }
                            componentsProps={{
                                paper: {
                                    sx: {
                                        "& .MuiAutocomplete-option": {
                                            fontSize: "12px",
                                        },
                                    },
                                },
                            }}
                            renderTags={(value: readonly string[], getTagProps) =>
                                value.map((option: string, index: number) => {
                                    const { onDelete, ...tagProps } = getTagProps({ index });
                                    return (
                                        <Box
                                            {...tagProps}
                                            key={index}
                                            sx={{
                                                backgroundColor: isDarkMode ? "#353535" : "#cfcfcf",
                                                color: isDarkMode ? "#fff" : "#000",
                                                borderRadius: "3px",
                                                padding: "0px 6px 0px 8px",
                                                fontSize: "11px",
                                                fontWeight: 500,
                                                margin: "1px 1px 1px 8px !important",
                                                display: "flex",
                                                alignItems: "center",
                                                height: "24px",
                                            }}
                                        >
                                            {option}
                                            <svg onClick={onDelete} style={{ marginLeft: "2px" }} width="14" height="14" viewBox="0 0 14 14" fill="none">
                                                <path d="M4.08203 4.08334L9.91536 9.91668M4.08203 9.91668L9.91536 4.08334" stroke="#A3A3A3" strokeWidth="1.16667" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </Box>
                                    );
                                })
                            }
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    variant="outlined"
                                    size="small"
                                    placeholder="Tags"
                                    sx={{
                                        "& .MuiOutlinedInput-root": {
                                            borderRadius: "4px",
                                            backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                                            height: "36px",
                                            minHeight: "36px",
                                            padding: "0 !important",

                                            "& .MuiAutocomplete-tag": {
                                                margin: "1px",
                                            },

                                            "& .MuiAutocomplete-input": {
                                                padding: "0px !important",
                                                margin: "0 !important",
                                                height: "100%",
                                                paddingLeft: "14px !important",
                                            },

                                            "& fieldset": {
                                                border: "none",
                                            },
                                            "&:hover fieldset": {
                                                border: "none",
                                            },
                                            "&.Mui-focused fieldset": {
                                                border: "none",
                                            },
                                        },

                                        "& .MuiInputBase-input": {
                                            padding: "0 !important",
                                            fontSize: "12px",
                                        },
                                    }}
                                />
                            )}
                        />
                    </Box>
                </Grid>



            </Grid>

            <Grid container columnSpacing={2} rowSpacing={0} mt={1}>
                <Grid item xs={5} sm={5}>
                    <Box sx={{ mb: 1 }}>
                        <Typography
                            sx={{
                                ...headerCss,
                                color: "#C2C2C2",
                                mb: 1,
                            }}
                        >
                            Access Level
                        </Typography>
                        <Autocomplete
                            // value={input.apiName}
                            options={["SQL", "Claude", "xAI"]}
                            fullWidth
                            // onChange={(_, value) =>
                            //   handleInputChange(index, "apiName", value || "")
                            // }
                            disableClearable // This removes the clear (X) button
                            clearOnBlur={false} // Prevents clearing the input on blur
                            popupIcon={<svg width="8" height="6" viewBox="0 0 8 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M4.00053 5.031L0.0195312 1.05L0.550531 0.518997L4.00053 3.969L7.45053 0.518997L7.98153 1.05L4.00053 5.031Z" fill={"white"} />
                            </svg>
                            }
                            componentsProps={{
                                paper: {
                                    sx: {
                                        "& .MuiAutocomplete-option": {
                                            fontSize: "12px", // Set your desired font size
                                        },
                                    },
                                },
                            }}
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    variant="outlined"
                                    size="small"
                                    placeholder="Target Database"
                                    // error={input.hasError && !input.apiName}
                                    // helperText={
                                    //   input.hasError && !input.apiName && !isBelow1300
                                    //     ? "api name is required"
                                    //     : ""
                                    // }

                                    sx={{
                                        "& .MuiOutlinedInput-root": {
                                            borderRadius: "4px",
                                            backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                                            paddingTop: "2px",
                                            paddingBottom: "2px",
                                            height: "36px", // Decrease input box height
                                            "&:hover fieldset": { border: "none" },
                                            "& fieldset": { border: "none" },
                                            "&.Mui-focused fieldset": { border: "none" },
                                        },
                                        "& .MuiInputBase-input": {
                                            fontSize: "12px",
                                            fontWeight: 400,
                                            padding: "0px", // Controls internal input height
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
                </Grid>
                <Grid item xs={7} sm={7}>
                    <Box sx={{ mb: 1 }}>
                        <Typography
                            sx={{
                                ...headerCss,
                                color: "#C2C2C2",
                                mb: 1,
                            }}
                        >
                            Assign Owner
                        </Typography>
                        <Autocomplete
                            // value={input.apiName}
                            options={["SQL", "Claude", "xAI"]}
                            fullWidth
                            // onChange={(_, value) =>
                            //   handleInputChange(index, "apiName", value || "")
                            // }
                            disableClearable // This removes the clear (X) button
                            clearOnBlur={false} // Prevents clearing the input on blur
                            popupIcon={<svg width="8" height="6" viewBox="0 0 8 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M4.00053 5.031L0.0195312 1.05L0.550531 0.518997L4.00053 3.969L7.45053 0.518997L7.98153 1.05L4.00053 5.031Z" fill={"white"} />
                            </svg>
                            }
                            componentsProps={{
                                paper: {
                                    sx: {
                                        "& .MuiAutocomplete-option": {
                                            fontSize: "12px", // Set your desired font size
                                        },
                                    },
                                },
                            }}
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    variant="outlined"
                                    size="small"
                                    placeholder="Target Database"
                                    // error={input.hasError && !input.apiName}
                                    // helperText={
                                    //   input.hasError && !input.apiName && !isBelow1300
                                    //     ? "api name is required"
                                    //     : ""
                                    // }

                                    sx={{
                                        "& .MuiOutlinedInput-root": {
                                            borderRadius: "4px",
                                            backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                                            paddingTop: "2px",
                                            paddingBottom: "2px",
                                            height: "36px", // Decrease input box height
                                            "&:hover fieldset": { border: "none" },
                                            "& fieldset": { border: "none" },
                                            "&.Mui-focused fieldset": { border: "none" },
                                        },
                                        "& .MuiInputBase-input": {
                                            fontSize: "12px",
                                            fontWeight: 400,
                                            padding: "0px", // Controls internal input height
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
                </Grid>
            </Grid>

            <Box sx={{ display: "flex", alignItems: "center", gap: 2, mt: 2 }}>
                <Button
                    onClick={() => { setIsCreated(true); onClose() }}
                    variant='contained' sx={{
                        height: "31px",
                        borderRadius: "3px", background: "#0098D1",
                        fontWeight: 500, fontSize: "12px", color: "#F5F5F5",
                        textTransform: "capitalize"

                    }}>
                    Create
                </Button>
                <Button onClick={onClose} variant='contained' sx={{
                    height: "31px", borderRadius: "3px", background: "#353535", fontWeight: 500, fontSize: "12px", color: "#F5F5F5",
                    textTransform: "capitalize",
                    boxShadow: "none", bgcolor: "#3C3C3C"
                }}>
                    Cancel
                </Button>
            </Box>

        </Dialog >
    );
};

export default AddTaskModal;

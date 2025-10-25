'use client';

import React, { Dispatch, SetStateAction } from 'react';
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
import { v4 as uuidv4 } from "uuid";
import { dataBlock } from '../NewWorkflow';

interface AddTaskModalProps {
    open: boolean;
    onClose: () => void;
    setWorkflowData: Dispatch<SetStateAction<dataBlock[] | []>>;
    modalMode: string;
    setOpenEdit: Dispatch<SetStateAction<boolean>>;
}

const AddEditTaskModal: React.FC<AddTaskModalProps> = (props: AddTaskModalProps) => {
    const { open, onClose, setWorkflowData, modalMode, setOpenEdit } = props;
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
                    py: 4,
                    px: 4,
                    borderRadius: "10px",
                    width: "660px",
                },
            }}
        >
            <Box sx={{ display: "flex", alignItems: "center", width: "100%", justifyContent: "space-between" }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                    <svg width="16" height="19" viewBox="0 0 16 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M6.55332 13.076L4.66968 11.2167C4.6183 11.166 4.56163 11.1278 4.49969 11.1021C4.43775 11.0764 4.3744 11.0639 4.30964 11.0646C4.24488 11.0653 4.1773 11.0778 4.10691 11.1021C4.03652 11.1264 3.97528 11.1646 3.9232 11.2167C3.80705 11.3312 3.74898 11.4552 3.74898 11.5885C3.74898 11.7219 3.80705 11.8455 3.9232 11.9594L5.96415 13.9792C6.05566 14.0694 6.14963 14.1333 6.24607 14.1708C6.3425 14.2069 6.44738 14.225 6.56071 14.225C6.67404 14.225 6.77892 14.2069 6.87535 14.1708C6.97179 14.1347 7.06611 14.0708 7.15832 13.9792L11.4155 9.77812C11.5183 9.67674 11.5732 9.55521 11.5802 9.41354C11.5873 9.27187 11.5324 9.14375 11.4155 9.02917C11.2987 8.91458 11.172 8.85729 11.0354 8.85729C10.8988 8.85729 10.7721 8.91458 10.6553 9.02917L6.55332 13.076ZM1.9836 18.875C1.4972 18.875 1.0914 18.7146 0.766202 18.3937C0.441 18.0729 0.278048 17.6726 0.277344 17.1927V1.80729C0.277344 1.32812 0.440296 0.928125 0.766202 0.607292C1.09211 0.286458 1.49791 0.125694 1.9836 0.125H9.59945C9.82681 0.125 10.0478 0.170139 10.2625 0.260417C10.4772 0.350695 10.6609 0.471875 10.8137 0.623958L14.5524 4.3125C14.7052 4.46389 14.8277 4.64514 14.9199 4.85625C15.0121 5.06736 15.0582 5.28542 15.0582 5.51042V17.1917C15.0582 17.6708 14.8952 18.0712 14.5693 18.3927C14.2434 18.7142 13.8383 18.875 13.3541 18.875H1.9836ZM9.78 4.49167V1.16667H1.9836C1.821 1.16667 1.67177 1.23333 1.53592 1.36667C1.40006 1.5 1.33249 1.64687 1.33319 1.80729V17.1927C1.33319 17.3524 1.40077 17.4993 1.53592 17.6333C1.67107 17.7674 1.81994 17.834 1.98254 17.8333H13.3541C13.5159 17.8333 13.6648 17.7667 13.8007 17.6333C13.9365 17.5 14.0041 17.3528 14.0034 17.1917V5.33333H10.6331C10.3875 5.33333 10.184 5.25347 10.0228 5.09375C9.86165 4.93403 9.7807 4.73333 9.78 4.49167Z" fill="white" />
                    </svg>
                    <Typography sx={{
                        fontWeight: 700,
                        fontSize: "16.78px"
                    }}>{modalMode === "edit" ? "Edit" : "Add"} Task</Typography>

                </Box>

                <IconButton onClick={onClose}>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0.757308 13.3305L0.00976562 12.583L5.92253 6.67019L0.00976562 0.75743L0.757308 0.0098877L6.67007 5.92265L12.5828 0.0098877L13.3304 0.75743L7.41761 6.67019L13.3304 12.583L12.5828 13.3305L6.67007 7.41773L0.757308 13.3305Z" fill="white" />
                    </svg>

                </IconButton>
            </Box>

            <Grid container spacing={2} mt={1.25}>
                <Grid item sm={3}>
                    <Box sx={{ mb: 1 }}>
                        <Typography
                            sx={{
                                ...headerCss,
                                color: "#C2C2C2",
                                mb: 1,
                            }}
                        >
                            Task Type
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
                                    placeholder="Task Type"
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

                <Grid item xs={4.5}>
                    <Box sx={{ mb: 1 }}>
                        <Typography
                            sx={{
                                ...headerCss,
                                color: "#C2C2C2",
                                mb: 1,
                            }}
                        >
                            Task Name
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
                            placeholder="Task Name"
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

                <Grid item sm={4.5}>
                    <Box sx={{ mb: 1 }}>
                        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                            <Typography
                                sx={{
                                    ...headerCss,
                                    color: "#C2C2C2",
                                    mb: 1,
                                }}
                            >
                                Select Script
                            </Typography>
                            <Button
                                onClick={() => { setOpenEdit(true) }}
                                variant="outlined"
                                sx={{
                                    textTransform: "capitalize",
                                    color: theme.palette.text.primary,
                                    backgroundColor: isDarkMode ? "transparent" : "#e0e0e0",
                                    "&:hover": {
                                        borderColor: isDarkMode ? "#505050" : "#d0d0d0",
                                        backgroundColor: isDarkMode ? "#505050" : "#d0d0d0",
                                    },
                                    height: "21px",
                                    border: "0.5px solid #505050",
                                    fontWeight: 400,
                                    fontSize: "10px",
                                    borderRadius: "3px",
                                    // mb: 1.5,
                                    width: "73px",
                                    p: 0
                                }}
                            >
                                <span style={{ marginTop: "2px" }}>View Script</span>

                            </Button>
                        </Box>

                        <Autocomplete
                            // multiple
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
                                            sx={{
                                                backgroundColor: isDarkMode ? "#353535" : "#cfcfcf",
                                                color: isDarkMode ? "#fff" : "#000",
                                                borderRadius: "3px",
                                                padding: "0px 6px 0px 8px",
                                                fontSize: "11px",
                                                fontWeight: 500,
                                                margin: "1px",
                                                display: "flex",
                                                alignItems: "center",
                                                height: "20px",
                                            }}
                                            key={index}
                                        >
                                            {option}
                                            <svg onClick={onDelete} style={{ marginLeft: "2px" }} width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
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
                                            paddingTop: "2px",
                                            paddingBottom: "2px",
                                            minHeight: "36px", // Decrease input box height
                                            "&:hover fieldset": { border: "none" },
                                            "& fieldset": { border: "none" },
                                            "&.Mui-focused fieldset": { border: "none" },
                                        },
                                        "& .MuiInputBase-input": {
                                            fontSize: "12px",
                                            fontWeight: 400,
                                            padding: "4px 0px", // Controls internal input height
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

            <Grid container spacing={2} mt={0.75}>
                <Grid item sm={3}>
                    <Box sx={{ mb: 1 }}>
                        <Typography
                            sx={{
                                ...headerCss,
                                color: "#C2C2C2",
                                mb: 1,
                            }}
                        >
                            Target Database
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

                <Grid item xs={4.5}>
                    <Box sx={{ mb: 1 }}>
                        <Typography
                            sx={{
                                ...headerCss,
                                color: "#C2C2C2",
                                mb: 1,
                            }}
                        >
                            Parameters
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
                            placeholder="Parameters "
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

                <Grid item xs={1.75}>
                    <Box sx={{ mb: 1 }}>
                        <Typography
                            sx={{
                                ...headerCss,
                                color: "#C2C2C2",
                                mb: 1,
                            }}
                        >
                            Attempts
                        </Typography>

                        <TextField
                            fullWidth
                            variant="outlined"
                            // value={formData?.port || ""}
                            // disabled={isDisabled}
                            // onChange={handleChange}
                            name="Attempts"
                            //error={errors.port}
                            // helperText={errors.port ? "port is required" : ""}
                            placeholder="Attempts"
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

                <Grid item xs={2.75}>
                    <Box sx={{ mb: 1 }}>
                        <Typography
                            sx={{
                                ...headerCss,
                                color: "#C2C2C2",
                                mb: 1,
                            }}
                        >
                            Timeout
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
                            placeholder="Timeout"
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

            <Box sx={{ display: "flex", alignItems: "center", gap: 2, mt: 2 }}>
                <Button
                    onClick={() => { setWorkflowData((prev) => [...prev, { id: uuidv4() }]); onClose() }}
                    variant='contained' sx={{
                        height: "31px",
                        borderRadius: "3px", background: "#0098D1",
                        fontWeight: 500, fontSize: "12px", color: "#F5F5F5",
                        textTransform: "capitalize"

                    }}>
                    {modalMode === "edit" ? "Save" : "Add"}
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

export default AddEditTaskModal;

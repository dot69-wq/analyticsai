import React, { useState } from 'react';
import {
    Box,
    Typography,
    Grid,
    Divider,
    TextField,
    Checkbox,
    FormControlLabel,
    Autocomplete,
    useTheme,
    Button
} from '@mui/material';
import { headerCss } from '../../connection/snowflake/MainComponent';

const ScheduleExecution = () => {

    const theme = useTheme();
    const isDarkMode = theme.palette.mode === "dark";

    const [masterData, setMasterData] = useState({
        notification: [{ channel: "", target: "", trigger: "" }],
        workflow: [{ key: "", value: "", desc: "" }],
        secret: [{ secretName: "", source: "" }],
        environment: [{ key: "", value: "" }]
    })

    const addConfigurations = (_: React.MouseEvent<HTMLButtonElement>, type: string) => {
        const resData = JSON.parse(JSON.stringify(masterData));
        let resObj;
        switch (type) {
            case "notification":
                resObj = { channel: "", target: "", trigger: "" };
                break;
            case "workflow":
                resObj = { key: "", value: "", desc: "" };
                break;
            case "secret":
                resObj = { secretName: "", source: "" };
                break;
            case "environment":
                resObj = { key: "", value: "" };
                break;
        }
        resData[type].push(resObj);
        setMasterData(resData);
    }

    return (
        <Box>
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Box sx={{ width: "calc(70% - 0.5rem)" }}>
                    <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
                        <Box sx={{ width: "calc(50% - 0.5rem)" }}>
                            <Box>
                                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
                                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M4.995 0C2.235 0 0 2.24 0 5C0 7.76 2.235 10 4.995 10C7.76 10 10 7.76 10 5C10 2.24 7.76 0 4.995 0ZM5 9C2.79 9 1 7.21 1 5C1 2.79 2.79 1 5 1C7.21 1 9 2.79 9 5C9 7.21 7.21 9 5 9ZM5.25 2.5H4.5V5.5L7.125 7.075L7.5 6.46L5.25 5.125V2.5Z" fill="white" />
                                    </svg>
                                    <Typography sx={{
                                        fontWeight: 800,
                                        fontSize: "11px"
                                    }}>
                                        Schedule & Execution
                                    </Typography>

                                </Box>

                                <Grid container spacing={1} sx={{ mb: 0.75 }}>
                                    {/* Schedule Type */}
                                    <Grid item xs={12} sm={4}>
                                        <Box sx={{ mb: 1, }} >
                                            <Typography
                                                sx={{
                                                    ...headerCss,
                                                    color: theme.palette.text.secondary,
                                                    mb: 1,
                                                }}
                                            >
                                                Schedule Type
                                            </Typography>
                                            <Autocomplete
                                                // value={input.apiName}
                                                options={["OpenAI", "Claude", "xAI"]}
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
                                                        placeholder="Schedule Type"
                                                        // error={input.hasError && !input.apiName}
                                                        // helperText={
                                                        //   input.hasError && !input.apiName && !isBelow1300
                                                        //     ? "api name is required"
                                                        //     : ""
                                                        // }

                                                        sx={{
                                                            "& .MuiOutlinedInput-root": {
                                                                borderRadius: "4px",
                                                                backgroundColor: "#404040",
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

                                    {/* Cron Expression */}
                                    <Grid item xs={12} sm={8}>
                                        <Box sx={{ mb: 1, }}>
                                            <Typography
                                                sx={{
                                                    ...headerCss,
                                                    color: theme.palette.text.secondary,
                                                    mb: 1,
                                                }}
                                            >
                                                Cron Expression
                                            </Typography>

                                            <Box
                                                sx={{
                                                    display: "inline-flex",
                                                    alignItems: "center",
                                                    px: 1,
                                                    bgcolor: "#404040", // dark background
                                                    borderRadius: "4px",
                                                    color: "#ffffff",
                                                    fontFamily: "monospace",
                                                    fontSize: "14px",
                                                    height: "36px",
                                                    width: "100%",
                                                    gap: "8px"
                                                }}
                                            >
                                                <TextField
                                                    variant="outlined"
                                                    name="workflowName"
                                                    placeholder="Cron Expression"
                                                    autoComplete="off"
                                                    InputProps={{
                                                        disableUnderline: true,
                                                    }}
                                                    sx={{
                                                        width: "30%", // or any fixed small width you want
                                                        height: "20px",
                                                        "& .MuiOutlinedInput-root": {
                                                            borderRadius: 0,
                                                            backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                                                            borderBottom: "0.5px solid #FFFFFF66",
                                                            height: "28px", // ensure fixed height
                                                            "& fieldset": {
                                                                border: "none",
                                                            },
                                                        },
                                                        "& input": {
                                                            padding: '0 4px', // ✅ remove all padding
                                                            height: "100%",
                                                            lineHeight: "28px", // for vertical centering
                                                            fontSize: "12px",
                                                            color: theme.palette.text.primary,
                                                            fontWeight: 400,
                                                            "::placeholder": {
                                                                fontSize: "12px",
                                                                color: isDarkMode ? "#a0a0a0" : "#606060",
                                                                opacity: 1, // ensure it's visible
                                                            },
                                                        },
                                                    }}
                                                />

                                                <Typography
                                                    component="span"
                                                    sx={{
                                                        fontWeight: 400,
                                                        fontSize: "11px",
                                                        color: "#f5f5f5"
                                                    }}
                                                >
                                                    Runs every day at 6:00 AM
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </Grid>
                                </Grid>

                                <Grid container spacing={1} sx={{ mb: 0.75 }}>
                                    {/* Timezone */}
                                    <Grid item xs={12} sm={4}>
                                        <Box >
                                            <Typography
                                                sx={{
                                                    ...headerCss,
                                                    color: theme.palette.text.secondary,
                                                    mb: 1,
                                                }}
                                            >
                                                Timezone
                                            </Typography>

                                            <TextField
                                                fullWidth
                                                variant="outlined"
                                                // value={formData?.host || ""}
                                                // disabled={isDisabled}
                                                // onChange={handleChange}
                                                name="workflowName"
                                                // error={errors.host}
                                                // helperText={errors.host ? "host is required" : ""}
                                                placeholder="Timezone"
                                                autoComplete="off"
                                                InputProps={{
                                                    disableUnderline: true,
                                                    style: {
                                                        backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                                                        color: theme.palette.text.primary,
                                                        borderRadius: "3px",
                                                        height: "36px",
                                                        // border: errors.host ? "1px solid #FF6A55" : "none",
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
                                                            // color: errors.host ? "#FF6A55" : undefined, // Red when error, default otherwise
                                                            // opacity: errors.host ? 1 : 0.6, // Make it more visible when error
                                                        },
                                                    },
                                                }}
                                            />
                                        </Box>
                                    </Grid>

                                    {/* Max Concurrent Runs */}
                                    <Grid item xs={12} sm={8}>
                                        <Box >
                                            <Typography
                                                sx={{
                                                    ...headerCss,
                                                    color: theme.palette.text.secondary,
                                                    mb: 1,
                                                }}
                                            >
                                                Max Concurrent Runs
                                            </Typography>

                                            <Box
                                                sx={{
                                                    display: "inline-flex",
                                                    alignItems: "center",
                                                    px: 1,
                                                    bgcolor: "#404040", // dark background
                                                    borderRadius: "4px",
                                                    color: "#ffffff",
                                                    fontFamily: "monospace",
                                                    fontSize: "14px",
                                                    height: "36px",
                                                    width: "100%",
                                                    gap: "8px"
                                                }}
                                            >
                                                <TextField
                                                    variant="outlined"
                                                    name="workflowName"
                                                    placeholder="Cron Expression"
                                                    autoComplete="off"
                                                    InputProps={{
                                                        disableUnderline: true,
                                                    }}
                                                    sx={{
                                                        width: "10%", // or any fixed small width you want
                                                        height: "20px",
                                                        "& .MuiOutlinedInput-root": {
                                                            borderRadius: 0,
                                                            backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                                                            borderBottom: "0.5px solid #FFFFFF66",
                                                            height: "28px", // ensure fixed height
                                                            "& fieldset": {
                                                                border: "none",
                                                            },
                                                        },
                                                        "& input": {
                                                            padding: '0 4px', // ✅ remove all padding
                                                            height: "100%",
                                                            lineHeight: "28px", // for vertical centering
                                                            fontSize: "12px",
                                                            color: theme.palette.text.primary,
                                                            fontWeight: 400,
                                                            "::placeholder": {
                                                                fontSize: "12px",
                                                                color: isDarkMode ? "#a0a0a0" : "#606060",
                                                                opacity: 1, // ensure it's visible
                                                            },
                                                        },
                                                    }}
                                                />

                                                <Typography
                                                    component="span"
                                                    sx={{
                                                        fontWeight: 400,
                                                        fontSize: "11px",
                                                        color: "#f5f5f5"
                                                    }}
                                                >
                                                    Max workflows running in parallel
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </Grid>
                                </Grid>

                                {/* Checkbox Section */}
                                <Grid container sx={{ mt: 1.75 }}>
                                    <Grid item xs={12} sm={6} >
                                        <FormControlLabel
                                            control={
                                                <Checkbox
                                                    defaultChecked
                                                    icon={<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M0.667969 15.3333V0.666656H15.3346V15.3333H0.667969ZM1.58464 14.4167H14.418V1.58332H1.58464V14.4167Z" fill="#A3A3A3" />
                                                    </svg>
                                                    }
                                                    checkedIcon={<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M6.71797 11.2157L12.581 5.35266L11.9329 4.70366L6.71797 9.91766L4.10547 7.30516L3.45647 7.95416L6.71797 11.2157ZM2.1493 15.3333C1.72702 15.3333 1.37472 15.1922 1.09239 14.9098C0.810052 14.6275 0.66858 14.2749 0.667969 13.852V2.14799C0.667969 1.72571 0.809441 1.37341 1.09239 1.09107C1.37533 0.80874 1.72764 0.667268 2.1493 0.666656H13.8542C14.2759 0.666656 14.6282 0.808129 14.9111 1.09107C15.1941 1.37402 15.3352 1.72632 15.3346 2.14799V13.8529C15.3346 14.2746 15.1935 14.6269 14.9111 14.9098C14.6288 15.1928 14.2762 15.3339 13.8533 15.3333H2.1493ZM2.1493 14.4167H13.8542C13.9948 14.4167 14.124 14.358 14.242 14.2407C14.3599 14.1233 14.4186 13.9938 14.418 13.852V2.14799C14.418 2.00682 14.3593 1.87727 14.242 1.75932C14.1246 1.64138 13.9951 1.58271 13.8533 1.58332H2.1493C2.00814 1.58332 1.87858 1.64199 1.76064 1.75932C1.64269 1.87666 1.58402 2.00621 1.58464 2.14799V13.8529C1.58464 13.9935 1.6433 14.1227 1.76064 14.2407C1.87797 14.3586 2.00722 14.4173 2.14839 14.4167" fill="#A3A3A3" />
                                                    </svg>
                                                    }
                                                    sx={{
                                                        color: "#A3A3A3", // Unchecked color
                                                        '&.Mui-checked': {
                                                            color: "#A3A3A3", // Checked color
                                                        },
                                                        '& .MuiSvgIcon-root': {
                                                            fontSize: 20, // Smaller checkbox

                                                        },
                                                        ml: 0.5
                                                    }}
                                                />
                                            }
                                            label="Allow Manual Trigger"
                                            sx={{
                                                color: "#A3A3A3", // Text color
                                                '.MuiFormControlLabel-label': {
                                                    mt: 0.5,
                                                    fontWeight: 500,
                                                    fontSize: "11px"

                                                },
                                                my: 0
                                            }}
                                        />
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <FormControlLabel
                                            control={
                                                <Checkbox
                                                    defaultChecked
                                                    icon={<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M0.667969 15.3333V0.666656H15.3346V15.3333H0.667969ZM1.58464 14.4167H14.418V1.58332H1.58464V14.4167Z" fill="#A3A3A3" />
                                                    </svg>
                                                    }
                                                    checkedIcon={<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M6.71797 11.2157L12.581 5.35266L11.9329 4.70366L6.71797 9.91766L4.10547 7.30516L3.45647 7.95416L6.71797 11.2157ZM2.1493 15.3333C1.72702 15.3333 1.37472 15.1922 1.09239 14.9098C0.810052 14.6275 0.66858 14.2749 0.667969 13.852V2.14799C0.667969 1.72571 0.809441 1.37341 1.09239 1.09107C1.37533 0.80874 1.72764 0.667268 2.1493 0.666656H13.8542C14.2759 0.666656 14.6282 0.808129 14.9111 1.09107C15.1941 1.37402 15.3352 1.72632 15.3346 2.14799V13.8529C15.3346 14.2746 15.1935 14.6269 14.9111 14.9098C14.6288 15.1928 14.2762 15.3339 13.8533 15.3333H2.1493ZM2.1493 14.4167H13.8542C13.9948 14.4167 14.124 14.358 14.242 14.2407C14.3599 14.1233 14.4186 13.9938 14.418 13.852V2.14799C14.418 2.00682 14.3593 1.87727 14.242 1.75932C14.1246 1.64138 13.9951 1.58271 13.8533 1.58332H2.1493C2.00814 1.58332 1.87858 1.64199 1.76064 1.75932C1.64269 1.87666 1.58402 2.00621 1.58464 2.14799V13.8529C1.58464 13.9935 1.6433 14.1227 1.76064 14.2407C1.87797 14.3586 2.00722 14.4173 2.14839 14.4167" fill="#A3A3A3" />
                                                    </svg>
                                                    }
                                                    sx={{
                                                        color: "#A3A3A3", // Unchecked color
                                                        '&.Mui-checked': {
                                                            color: "#A3A3A3", // Checked color
                                                        },
                                                        '& .MuiSvgIcon-root': {
                                                            fontSize: 20, // Smaller checkbox

                                                        },
                                                    }}
                                                />
                                            }
                                            label="Backfill Support"
                                            sx={{
                                                color: "#A3A3A3", // Text color
                                                '.MuiFormControlLabel-label': {
                                                    mt: 0.5,
                                                    fontWeight: 500,
                                                    fontSize: "11px"

                                                },
                                                my: 0
                                            }}
                                        />
                                    </Grid>
                                    <Grid item xs={12} sm={6} >
                                        <FormControlLabel
                                            control={
                                                <Checkbox
                                                    defaultChecked
                                                    icon={<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M0.667969 15.3333V0.666656H15.3346V15.3333H0.667969ZM1.58464 14.4167H14.418V1.58332H1.58464V14.4167Z" fill="#A3A3A3" />
                                                    </svg>
                                                    }
                                                    checkedIcon={<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M6.71797 11.2157L12.581 5.35266L11.9329 4.70366L6.71797 9.91766L4.10547 7.30516L3.45647 7.95416L6.71797 11.2157ZM2.1493 15.3333C1.72702 15.3333 1.37472 15.1922 1.09239 14.9098C0.810052 14.6275 0.66858 14.2749 0.667969 13.852V2.14799C0.667969 1.72571 0.809441 1.37341 1.09239 1.09107C1.37533 0.80874 1.72764 0.667268 2.1493 0.666656H13.8542C14.2759 0.666656 14.6282 0.808129 14.9111 1.09107C15.1941 1.37402 15.3352 1.72632 15.3346 2.14799V13.8529C15.3346 14.2746 15.1935 14.6269 14.9111 14.9098C14.6288 15.1928 14.2762 15.3339 13.8533 15.3333H2.1493ZM2.1493 14.4167H13.8542C13.9948 14.4167 14.124 14.358 14.242 14.2407C14.3599 14.1233 14.4186 13.9938 14.418 13.852V2.14799C14.418 2.00682 14.3593 1.87727 14.242 1.75932C14.1246 1.64138 13.9951 1.58271 13.8533 1.58332H2.1493C2.00814 1.58332 1.87858 1.64199 1.76064 1.75932C1.64269 1.87666 1.58402 2.00621 1.58464 2.14799V13.8529C1.58464 13.9935 1.6433 14.1227 1.76064 14.2407C1.87797 14.3586 2.00722 14.4173 2.14839 14.4167" fill="#A3A3A3" />
                                                    </svg>
                                                    }
                                                    sx={{
                                                        color: "#A3A3A3", // Unchecked color
                                                        '&.Mui-checked': {
                                                            color: "#A3A3A3", // Checked color
                                                        },
                                                        '& .MuiSvgIcon-root': {
                                                            fontSize: 20, // Smaller checkbox

                                                        },
                                                        ml: 0.5
                                                    }}

                                                />
                                            }
                                            label="Pause on Workflow Creation"
                                            sx={{
                                                color: "#A3A3A3", // Text color
                                                '.MuiFormControlLabel-label': {
                                                    mt: 0.5,
                                                    fontWeight: 500,
                                                    fontSize: "11px"

                                                },
                                            }}
                                        />
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <FormControlLabel
                                            control={
                                                <Checkbox
                                                    defaultChecked
                                                    icon={<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M0.667969 15.3333V0.666656H15.3346V15.3333H0.667969ZM1.58464 14.4167H14.418V1.58332H1.58464V14.4167Z" fill="#A3A3A3" />
                                                    </svg>
                                                    }
                                                    checkedIcon={<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M6.71797 11.2157L12.581 5.35266L11.9329 4.70366L6.71797 9.91766L4.10547 7.30516L3.45647 7.95416L6.71797 11.2157ZM2.1493 15.3333C1.72702 15.3333 1.37472 15.1922 1.09239 14.9098C0.810052 14.6275 0.66858 14.2749 0.667969 13.852V2.14799C0.667969 1.72571 0.809441 1.37341 1.09239 1.09107C1.37533 0.80874 1.72764 0.667268 2.1493 0.666656H13.8542C14.2759 0.666656 14.6282 0.808129 14.9111 1.09107C15.1941 1.37402 15.3352 1.72632 15.3346 2.14799V13.8529C15.3346 14.2746 15.1935 14.6269 14.9111 14.9098C14.6288 15.1928 14.2762 15.3339 13.8533 15.3333H2.1493ZM2.1493 14.4167H13.8542C13.9948 14.4167 14.124 14.358 14.242 14.2407C14.3599 14.1233 14.4186 13.9938 14.418 13.852V2.14799C14.418 2.00682 14.3593 1.87727 14.242 1.75932C14.1246 1.64138 13.9951 1.58271 13.8533 1.58332H2.1493C2.00814 1.58332 1.87858 1.64199 1.76064 1.75932C1.64269 1.87666 1.58402 2.00621 1.58464 2.14799V13.8529C1.58464 13.9935 1.6433 14.1227 1.76064 14.2407C1.87797 14.3586 2.00722 14.4173 2.14839 14.4167" fill="#A3A3A3" />
                                                    </svg>
                                                    }
                                                    sx={{
                                                        color: "#A3A3A3", // Unchecked color
                                                        '&.Mui-checked': {
                                                            color: "#A3A3A3", // Checked color
                                                        },
                                                        '& .MuiSvgIcon-root': {
                                                            fontSize: 20, // Smaller checkbox

                                                        },
                                                    }}
                                                />
                                            }
                                            label="Catchup Missed Runs"
                                            sx={{
                                                color: "#A3A3A3", // Text color
                                                '.MuiFormControlLabel-label': {
                                                    mt: 0.5,
                                                    fontWeight: 500,
                                                    fontSize: "11px"

                                                },
                                                my: 0
                                            }}
                                        />
                                    </Grid>
                                </Grid>

                                <Divider sx={{ mt: 2.75 }} />
                            </Box>
                        </Box>

                        <Box sx={{ width: "calc(50% - 0.5rem)" }}>
                            <Box>
                                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}>
                                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M5.09375 2.61949C5.68721 2.4604 6.31209 2.46033 6.90558 2.6193C7.49907 2.77827 8.04026 3.09067 8.47474 3.5251C8.90922 3.95953 9.22168 4.50068 9.38072 5.09416C9.53976 5.68763 9.53977 6.31251 9.38075 6.90599" stroke="white" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M8.47518 8.47499C7.81877 9.1314 6.92848 9.50017 6.00018 9.50017C5.07187 9.50017 4.18159 9.1314 3.52518 8.47499C2.86877 7.81858 2.5 6.9283 2.5 5.99999C2.5 5.07169 2.86877 4.1814 3.52518 3.52499" stroke="white" />
                                        <path d="M9.5 9.5L2.5 2.5" stroke="white" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M9.01953 1.56799C9.35873 1.65884 9.66803 1.83739 9.91633 2.08569C10.1646 2.33399 10.3432 2.6433 10.434 2.98249" stroke="white" strokeLinecap="round" />
                                    </svg>

                                    <Typography sx={{
                                        fontWeight: 800,
                                        fontSize: "11px"
                                    }}>
                                        SLA, Timeout & Retry
                                    </Typography>

                                </Box>


                                <Grid container spacing={2} sx={{ mb: 0.75 }}>
                                    {/* Schedule Type */}
                                    <Grid item xs={12} sm={12}>
                                        <Box sx={{ mb: 1 }}>
                                            <Typography
                                                sx={{
                                                    ...headerCss,
                                                    color: theme.palette.text.secondary,
                                                    mb: 1,
                                                }}
                                            >
                                                Schedule Type
                                            </Typography>

                                            <Box sx={{ mb: 1 }}>


                                                <TextField
                                                    fullWidth
                                                    variant="outlined"
                                                    // value={formData?.host || ""}
                                                    // disabled={isDisabled}
                                                    // onChange={handleChange}
                                                    name="workflowName"
                                                    // error={errors.host}
                                                    // helperText={errors.host ? "host is required" : ""}
                                                    placeholder="Cron Expression"
                                                    autoComplete="off"
                                                    InputProps={{
                                                        disableUnderline: true,
                                                        style: {
                                                            backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                                                            color: theme.palette.text.primary,
                                                            borderRadius: "3px",
                                                            height: "36px",
                                                            // border: errors.host ? "1px solid #FF6A55" : "none",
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
                                                                // color: errors.host ? "#FF6A55" : undefined, // Red when error, default otherwise
                                                                // opacity: errors.host ? 1 : 0.6, // Make it more visible when error
                                                            },
                                                        },
                                                    }}
                                                />
                                            </Box>

                                        </Box>
                                    </Grid>
                                </Grid>


                                <Grid container spacing={2} sx={{ mb: 0.75 }}>
                                    {/* Schedule Type */}
                                    <Grid item xs={12} sm={12}>
                                        <Box sx={{ mb: 1 }}>
                                            <Typography
                                                sx={{
                                                    ...headerCss,
                                                    color: theme.palette.text.secondary,
                                                    mb: 1,
                                                }}
                                            >
                                                Schedule Type
                                            </Typography>

                                            <Box sx={{ mb: 1 }}>


                                                <TextField
                                                    fullWidth
                                                    variant="outlined"
                                                    // value={formData?.host || ""}
                                                    // disabled={isDisabled}
                                                    // onChange={handleChange}
                                                    name="workflowName"
                                                    // error={errors.host}
                                                    // helperText={errors.host ? "host is required" : ""}
                                                    placeholder="Cron Expression"
                                                    autoComplete="off"
                                                    InputProps={{
                                                        disableUnderline: true,
                                                        style: {
                                                            backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                                                            color: theme.palette.text.primary,
                                                            borderRadius: "3px",
                                                            height: "36px",
                                                            // border: errors.host ? "1px solid #FF6A55" : "none",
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
                                                                // color: errors.host ? "#FF6A55" : undefined, // Red when error, default otherwise
                                                                // opacity: errors.host ? 1 : 0.6, // Make it more visible when error
                                                            },
                                                        },
                                                    }}
                                                />
                                            </Box>

                                        </Box>
                                    </Grid>
                                </Grid>



                                <Grid container spacing={2} sx={{ mb: 2 }}>
                                    {/* Timezone */}
                                    <Grid item xs={12} sm={4}>
                                        <Box sx={{ mb: 1 }}>
                                            <Typography
                                                sx={{
                                                    ...headerCss,
                                                    color: theme.palette.text.secondary,
                                                    mb: 1,
                                                }}
                                            >
                                                Timezone
                                            </Typography>

                                            <TextField
                                                fullWidth
                                                variant="outlined"
                                                // value={formData?.host || ""}
                                                // disabled={isDisabled}
                                                // onChange={handleChange}
                                                name="workflowName"
                                                // error={errors.host}
                                                // helperText={errors.host ? "host is required" : ""}
                                                placeholder="Timezone"
                                                autoComplete="off"
                                                InputProps={{
                                                    disableUnderline: true,
                                                    style: {
                                                        backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                                                        color: theme.palette.text.primary,
                                                        borderRadius: "3px",
                                                        height: "36px",
                                                        // border: errors.host ? "1px solid #FF6A55" : "none",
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
                                                            // color: errors.host ? "#FF6A55" : undefined, // Red when error, default otherwise
                                                            // opacity: errors.host ? 1 : 0.6, // Make it more visible when error
                                                        },
                                                    },
                                                }}
                                            />
                                        </Box>
                                    </Grid>

                                    {/* Max Concurrent Runs */}
                                    <Grid item xs={12} sm={8}>
                                        <Box sx={{ mb: 1 }}>
                                            <Typography
                                                sx={{
                                                    ...headerCss,
                                                    color: theme.palette.text.secondary,
                                                    mb: 1,
                                                }}
                                            >
                                                Max Concurrent Runs
                                            </Typography>

                                            <TextField
                                                fullWidth
                                                variant="outlined"
                                                // value={formData?.host || ""}
                                                // disabled={isDisabled}
                                                // onChange={handleChange}
                                                name="workflowName"
                                                // error={errors.host}
                                                // helperText={errors.host ? "host is required" : ""}
                                                placeholder="Max Concurrent Runs"
                                                autoComplete="off"
                                                InputProps={{
                                                    disableUnderline: true,
                                                    style: {
                                                        backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                                                        color: theme.palette.text.primary,
                                                        borderRadius: "3px",
                                                        height: "36px",
                                                        // border: errors.host ? "1px solid #FF6A55" : "none",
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
                                                            // color: errors.host ? "#FF6A55" : undefined, // Red when error, default otherwise
                                                            // opacity: errors.host ? 1 : 0.6, // Make it more visible when error
                                                        },
                                                    },
                                                }}
                                            />
                                        </Box>
                                    </Grid>
                                </Grid>

                                <Divider sx={{ mt: 3 }} />
                            </Box>
                        </Box>
                    </Box >

                    <Grid item xs={12} sm={7.8}>
                        <Box sx={{ width: "100%" }}>
                            <Box sx={{ width: '100%', display: 'flex', alignItems: "center", justifyContent: 'space-between', mb: 1.5 }}>
                                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path fillRule="evenodd" clipRule="evenodd" d="M5.25397 2.61C4.94347 2.694 4.65346 2.8255 4.45146 3.0075C3.89996 3.505 3.67547 4.179 3.67547 5.394C3.67547 6.26 3.18247 7.08 2.82747 7.611C2.75047 7.727 2.72647 7.8375 2.73097 7.904C2.73297 7.934 2.73997 7.948 2.74297 7.953C2.74497 7.9565 2.75097 7.966 2.77497 7.979C3.12097 8.164 3.64296 8.299 4.24646 8.3845C4.82736 8.46246 5.41286 8.50105 5.99897 8.5C6.13157 8.5 6.25875 8.55268 6.35252 8.64645C6.44629 8.74021 6.49897 8.86739 6.49897 9C6.49897 9.13261 6.44629 9.25979 6.35252 9.35355C6.25875 9.44732 6.13157 9.5 5.99897 9.5C5.43497 9.5 4.75696 9.4675 4.10596 9.375C3.46496 9.2835 2.80447 9.1285 2.30347 8.861C1.93497 8.664 1.75697 8.321 1.73347 7.9715C1.71047 7.642 1.82197 7.3165 1.99597 7.056C2.35447 6.519 2.67547 5.9265 2.67547 5.394C2.67547 4.0635 2.92147 3.0405 3.78197 2.265C4.14446 1.938 4.59996 1.7515 4.99146 1.645C5.31975 1.55396 5.65833 1.50523 5.99897 1.5C6.13157 1.5 6.25875 1.55268 6.35252 1.64645C6.44629 1.74021 6.49897 1.86739 6.49897 2C6.49897 2.13261 6.44629 2.25979 6.35252 2.35355C6.25875 2.44732 6.13157 2.5 5.99897 2.5C5.84597 2.5 5.56097 2.526 5.25397 2.61Z" fill="white" />
                                        <path fillRule="evenodd" clipRule="evenodd" d="M6.745 2.61C7.0555 2.694 7.3455 2.8255 7.5475 3.0075C8.099 3.505 8.3235 4.179 8.3235 5.394C8.3235 6.26 8.8165 7.08 9.1715 7.611C9.2485 7.727 9.2725 7.8375 9.268 7.904C9.26825 7.92109 9.26412 7.93796 9.256 7.953C9.254 7.9565 9.248 7.966 9.224 7.979C8.878 8.164 8.356 8.299 7.7525 8.3845C7.1716 8.46246 6.5861 8.50105 6 8.5C5.86739 8.5 5.74021 8.55268 5.64645 8.64645C5.55268 8.74021 5.5 8.86739 5.5 9C5.5 9.13261 5.55268 9.25979 5.64645 9.35355C5.74021 9.44732 5.86739 9.5 6 9.5C6.564 9.5 7.2415 9.4675 7.893 9.375C8.534 9.2835 9.1945 9.1285 9.6955 8.861C10.064 8.664 10.242 8.321 10.2655 7.9715C10.2885 7.642 10.177 7.3165 10.003 7.056C9.6445 6.519 9.3235 5.9265 9.3235 5.394C9.3235 4.0635 9.0775 3.0405 8.217 2.265C7.8545 1.938 7.399 1.7515 7.0075 1.645C6.67921 1.55396 6.34064 1.50523 6 1.5C5.86739 1.5 5.74021 1.55268 5.64645 1.64645C5.55268 1.74021 5.5 1.86739 5.5 2C5.5 2.13261 5.55268 2.25979 5.64645 2.35355C5.74021 2.44732 5.86739 2.5 6 2.5C6.153 2.5 6.438 2.526 6.745 2.61Z" fill="white" />
                                        <path d="M7.32422 1.84C7.32422 2.1875 6.62622 1.861 6.07422 1.861C5.52222 1.861 4.82422 2.1875 4.82422 1.8395C4.82422 1.492 5.32422 1 6.07422 1C6.82422 1 7.32422 1.492 7.32422 1.84Z" fill="white" />
                                        <path fillRule="evenodd" clipRule="evenodd" d="M5 9C5 9.26522 5.10536 9.51957 5.29289 9.70711C5.48043 9.89464 5.73478 10 6 10C6.26522 10 6.51957 9.89464 6.70711 9.70711C6.89464 9.51957 7 9.26522 7 9H8C8 9.53043 7.78929 10.0391 7.41421 10.4142C7.03914 10.7893 6.53043 11 6 11C5.46957 11 4.96086 10.7893 4.58579 10.4142C4.21071 10.0391 4 9.53043 4 9H5Z" fill="white" />
                                    </svg>

                                    <Typography sx={{ fontWeight: 800, fontSize: "11px" }}>
                                        Notifications & Alerts
                                    </Typography>
                                </Box>

                                <Button

                                    variant="outlined"
                                    startIcon={<svg width="8" height="8" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M4.0013 7.33332V0.666656M0.667969 3.99999H7.33464" stroke="#A3A3A3" strokeLinecap="round" />
                                    </svg>

                                    }
                                    sx={{
                                        textTransform: "capitalize",
                                        color: "#F5F5F5",
                                        borderColor: isDarkMode ? "#0098D1" : "#e0e0e0",
                                        backgroundColor: isDarkMode ? "#262626" : "#e0e0e0",
                                        "&:hover": {
                                            borderColor: isDarkMode ? "#505050" : "#d0d0d0",
                                            backgroundColor: isDarkMode ? "#505050" : "#d0d0d0",
                                        },
                                        height: "24px",
                                        border: "1px solid #A3A3A3",
                                        fontWeight: 400,
                                        fontSize: "11px",

                                    }}
                                    onClick={(e) => addConfigurations(e, "notification")}
                                >
                                    <span style={{ paddingTop: "2px", display: "inline-block" }}>Add Notification Rule</span>
                                </Button>
                            </Box>

                            <Grid container spacing={2}>
                                <Grid item xs={12} sm={3}>
                                    <Box sx={{ mb: 1 }}>
                                        <Typography
                                            sx={{
                                                ...headerCss,
                                                color: theme.palette.text.secondary,
                                                mb: 1,
                                            }}
                                        >
                                            Channel
                                        </Typography>



                                    </Box>
                                </Grid>

                                <Grid item xs={12} sm={3}>
                                    <Box sx={{ mb: 1 }}>
                                        <Typography
                                            sx={{
                                                ...headerCss,
                                                color: theme.palette.text.secondary,
                                                mb: 1,
                                            }}
                                        >
                                            Target
                                        </Typography>

                                    </Box>
                                </Grid>

                                <Grid item xs={12} sm={6}>
                                    <Box sx={{ mb: 1 }}>
                                        <Typography
                                            sx={{
                                                ...headerCss,
                                                color: theme.palette.text.secondary,
                                                mb: 1,
                                            }}
                                        >
                                            Triggers
                                        </Typography>



                                    </Box>
                                </Grid>
                            </Grid>

                            {masterData?.notification?.map((_, index) => (
                                <Grid key={index} container spacing={2}>

                                    <Grid item xs={12} sm={3}>
                                        <Box sx={{ mb: 1 }}>


                                            <TextField
                                                fullWidth
                                                variant="outlined"
                                                // value={formData?.host || ""}
                                                // disabled={isDisabled}
                                                // onChange={handleChange}
                                                name="workflowName"
                                                // error={errors.host}
                                                // helperText={errors.host ? "host is required" : ""}
                                                placeholder="Timezone"
                                                autoComplete="off"
                                                InputProps={{
                                                    disableUnderline: true,
                                                    style: {
                                                        backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                                                        color: theme.palette.text.primary,
                                                        borderRadius: "3px",
                                                        height: "36px",
                                                        // border: errors.host ? "1px solid #FF6A55" : "none",
                                                    },
                                                }}
                                                sx={{
                                                    mb: 1.84,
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
                                                            // color: errors.host ? "#FF6A55" : undefined, // Red when error, default otherwise
                                                            // opacity: errors.host ? 1 : 0.6, // Make it more visible when error
                                                        },
                                                    },
                                                }}
                                            />


                                        </Box>
                                    </Grid>

                                    <Grid item xs={12} sm={3}>
                                        <Box sx={{ mb: 1 }}>



                                            <TextField
                                                fullWidth
                                                variant="outlined"
                                                // value={formData?.host || ""}
                                                // disabled={isDisabled}
                                                // onChange={handleChange}
                                                name="workflowName"
                                                // error={errors.host}
                                                // helperText={errors.host ? "host is required" : ""}
                                                placeholder="Max Concurrent Runs"
                                                autoComplete="off"
                                                InputProps={{
                                                    disableUnderline: true,
                                                    style: {
                                                        backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                                                        color: theme.palette.text.primary,
                                                        borderRadius: "3px",
                                                        height: "36px",
                                                        // border: errors.host ? "1px solid #FF6A55" : "none",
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
                                                            // color: errors.host ? "#FF6A55" : undefined, // Red when error, default otherwise
                                                            // opacity: errors.host ? 1 : 0.6, // Make it more visible when error
                                                        },
                                                    },
                                                }}
                                            />
                                        </Box>
                                    </Grid>

                                    <Grid item xs={12} sm={6}>
                                        <Box sx={{ mb: 1 }}>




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
                            ))}



                            <Divider sx={{ mt: 1 }} />
                        </Box>
                    </Grid>

                    <Grid item xs={12} sm={7.8} mt={2}>
                        <Box sx={{ width: "100%" }}>
                            <Box sx={{ width: '100%', display: 'flex', alignItems: "center", justifyContent: 'space-between', mb: 1.5 }}>
                                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M2 8.5C1.85833 8.5 1.73967 8.452 1.644 8.356C1.54833 8.26 1.50033 8.14133 1.5 8V4C1.5 3.85833 1.548 3.73967 1.644 3.644C1.74 3.54833 1.85867 3.50033 2 3.5H10C10.1417 3.5 10.2605 3.548 10.3565 3.644C10.4525 3.74 10.5003 3.85867 10.5 4V5C10.5 5.14167 10.452 5.2605 10.356 5.3565C10.26 5.4525 10.1413 5.50033 10 5.5C9.85867 5.49967 9.74 5.45167 9.644 5.356C9.548 5.26033 9.5 5.14167 9.5 5V4.5H2.5V7.5H6.5C6.64167 7.5 6.7605 7.548 6.8565 7.644C6.9525 7.74 7.00033 7.85867 7 8C6.99967 8.14133 6.95167 8.26017 6.856 8.3565C6.76033 8.45283 6.64167 8.50067 6.5 8.5H2ZM9 8.2125V9.25C9 9.39167 8.952 9.5105 8.856 9.6065C8.76 9.7025 8.64133 9.75033 8.5 9.75C8.35867 9.74967 8.24 9.70167 8.144 9.606C8.048 9.51033 8 9.39167 8 9.25V7C8 6.85833 8.048 6.73967 8.144 6.644C8.24 6.54833 8.35867 6.50033 8.5 6.5H10.75C10.8917 6.5 11.0105 6.548 11.1065 6.644C11.2025 6.74 11.2503 6.85867 11.25 7C11.2497 7.14133 11.2017 7.26017 11.106 7.3565C11.0103 7.45283 10.8917 7.50067 10.75 7.5H9.7L11.15 8.9375C11.25 9.0375 11.3 9.15633 11.3 9.294C11.3 9.43167 11.25 9.55033 11.15 9.65C11.05 9.74967 10.9313 9.79967 10.794 9.8C10.6567 9.80033 10.5378 9.75033 10.4375 9.65L9 8.2125Z" fill="white" />
                                    </svg>


                                    <Typography sx={{ fontWeight: 800, fontSize: "11px" }}>
                                        Workflow Variables
                                    </Typography>
                                </Box>

                                <Button

                                    variant="outlined"
                                    startIcon={<svg width="8" height="8" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M4.0013 7.33332V0.666656M0.667969 3.99999H7.33464" stroke="#A3A3A3" strokeLinecap="round" />
                                    </svg>

                                    }
                                    sx={{
                                        textTransform: "capitalize",
                                        color: "#F5F5F5",
                                        borderColor: isDarkMode ? "#0098D1" : "#e0e0e0",
                                        backgroundColor: isDarkMode ? "#262626" : "#e0e0e0",
                                        "&:hover": {
                                            borderColor: isDarkMode ? "#505050" : "#d0d0d0",
                                            backgroundColor: isDarkMode ? "#505050" : "#d0d0d0",
                                        },
                                        height: "24px",
                                        border: "1px solid #A3A3A3",
                                        fontWeight: 400,
                                        fontSize: "11px",

                                    }}
                                    onClick={(e) => addConfigurations(e, "workflow")}
                                >
                                    <span style={{ paddingTop: "2px", display: "inline-block" }}>Add Variable</span>
                                </Button>

                            </Box>

                            <Grid container spacing={2} >

                                <Grid item xs={12} sm={3}>
                                    <Box sx={{ mb: 1 }}>
                                        <Typography
                                            sx={{
                                                ...headerCss,
                                                color: theme.palette.text.secondary,
                                                mb: 1,
                                            }}
                                        >
                                            Key
                                        </Typography>



                                    </Box>
                                </Grid>


                                <Grid item xs={12} sm={3}>
                                    <Box sx={{ mb: 1 }}>
                                        <Typography
                                            sx={{
                                                ...headerCss,
                                                color: theme.palette.text.secondary,
                                                mb: 1,
                                            }}
                                        >
                                            Value
                                        </Typography>




                                    </Box>
                                </Grid>

                                <Grid item xs={12} sm={6}>
                                    <Box sx={{}}>
                                        <Typography
                                            sx={{
                                                ...headerCss,
                                                color: theme.palette.text.secondary,
                                                mb: 1,
                                            }}
                                        >
                                            Description
                                        </Typography>


                                    </Box>
                                </Grid>
                            </Grid>

                            {masterData?.workflow?.map((_, index) => (
                                <Grid key={index} container spacing={2}>

                                    <Grid item xs={12} sm={3}>
                                        <Box sx={{ mb: 1 }}>


                                            <TextField
                                                fullWidth
                                                variant="outlined"
                                                // value={formData?.host || ""}
                                                // disabled={isDisabled}
                                                // onChange={handleChange}
                                                name="workflowName"
                                                // error={errors.host}
                                                // helperText={errors.host ? "host is required" : ""}
                                                placeholder="Timezone"
                                                autoComplete="off"
                                                InputProps={{
                                                    disableUnderline: true,
                                                    style: {
                                                        backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                                                        color: theme.palette.text.primary,
                                                        borderRadius: "3px",
                                                        height: "36px",
                                                        // border: errors.host ? "1px solid #FF6A55" : "none",
                                                    },
                                                }}
                                                sx={{
                                                    mb: 1.84,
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
                                                            // color: errors.host ? "#FF6A55" : undefined, // Red when error, default otherwise
                                                            // opacity: errors.host ? 1 : 0.6, // Make it more visible when error
                                                        },
                                                    },
                                                }}
                                            />

                                        </Box>
                                    </Grid>


                                    <Grid item xs={12} sm={3}>
                                        <Box sx={{ mb: 1 }}>




                                            <TextField
                                                fullWidth
                                                variant="outlined"
                                                // value={formData?.host || ""}
                                                // disabled={isDisabled}
                                                // onChange={handleChange}
                                                name="workflowName"
                                                // error={errors.host}
                                                // helperText={errors.host ? "host is required" : ""}
                                                placeholder="Max Concurrent Runs"
                                                autoComplete="off"
                                                InputProps={{
                                                    disableUnderline: true,
                                                    style: {
                                                        backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                                                        color: theme.palette.text.primary,
                                                        borderRadius: "3px",
                                                        height: "36px",
                                                        // border: errors.host ? "1px solid #FF6A55" : "none",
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
                                                            // color: errors.host ? "#FF6A55" : undefined, // Red when error, default otherwise
                                                            // opacity: errors.host ? 1 : 0.6, // Make it more visible when error
                                                        },
                                                    },
                                                }}
                                            />
                                        </Box>
                                    </Grid>

                                    <Grid item xs={12} sm={6}>
                                        <Box sx={{}}>



                                            <TextField
                                                fullWidth
                                                variant="outlined"
                                                // value={formData?.host || ""}
                                                // disabled={isDisabled}
                                                // onChange={handleChange}
                                                name="workflowName"
                                                // error={errors.host}
                                                // helperText={errors.host ? "host is required" : ""}
                                                placeholder="Max Concurrent Runs"
                                                autoComplete="off"
                                                InputProps={{
                                                    disableUnderline: true,
                                                    style: {
                                                        backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                                                        color: theme.palette.text.primary,
                                                        borderRadius: "3px",
                                                        height: "36px",
                                                        // border: errors.host ? "1px solid #FF6A55" : "none",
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
                                                            // color: errors.host ? "#FF6A55" : undefined, // Red when error, default otherwise
                                                            // opacity: errors.host ? 1 : 0.6, // Make it more visible when error
                                                        },
                                                    },
                                                }}
                                            />
                                        </Box>
                                    </Grid>
                                </Grid>
                            ))}
                            <Divider sx={{ mt: 1 }} />
                        </Box>
                    </Grid>

                    <Box sx={{ display: "flex", gap: 1, mt: 3 }}>
                        <Box sx={{ width: "100%" }}>
                            <Box sx={{ width: '100%', display: 'flex', alignItems: "center", justifyContent: 'space-between' }}>
                                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}>
                                    <svg width="10" height="12" viewBox="0 0 10 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M2.125 1.875H0.625V10.875H4.375M5.875 1.875H7.375V5.625M5.125 7.125V10.125C5.125 10.3748 5.5 10.875 7 10.875C8.5 10.875 8.875 10.2502 8.875 10.125V7.125M5.125 7.125C5.125 6.75 5.875 6.375 7 6.375C8.125 6.375 8.875 6.75 8.875 7.125M5.125 7.125C5.125 7.37475 5.5 7.875 7 7.875C8.5 7.875 8.875 7.37475 8.875 7.125M5.125 8.625C5.125 8.87475 5.5 9.375 7 9.375C8.5 9.375 8.875 8.87475 8.875 8.625M2.125 1.125H5.875L5.40625 2.625H2.59375L2.125 1.125Z" stroke="white" strokeWidth="0.75" strokeLinejoin="round" />
                                    </svg>

                                    <Typography sx={{ fontWeight: 800, fontSize: "11px" }}>
                                        Integrations
                                    </Typography>
                                </Box>

                            </Box>

                            <Grid container columnSpacing={2} rowSpacing={0.5} sx={{ mb: 0.75 }}>
                                {/* Schedule Type */}


                                <Grid item xs={12} sm={6}>
                                    <Box >
                                        <Typography
                                            sx={{
                                                ...headerCss,
                                                color: theme.palette.text.secondary,
                                                mb: 1,
                                            }}
                                        >
                                            Databases Connected
                                        </Typography>

                                        <TextField
                                            fullWidth
                                            variant="outlined"
                                            // value={formData?.host || ""}
                                            // disabled={isDisabled}
                                            // onChange={handleChange}
                                            name="workme"
                                            // error={errors.host}
                                            // helperText={errors.host ? "host is required" : ""}
                                            placeholder="Databases Connected"
                                            autoComplete="off"
                                            InputProps={{
                                                disableUnderline: true,
                                                style: {
                                                    backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                                                    color: theme.palette.text.primary,
                                                    borderRadius: "3px",
                                                    height: "36px",
                                                    // border: errors.host ? "1px solid #FF6A55" : "none",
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
                                                        // color: errors.host ? "#FF6A55" : undefined, // Red when error, default otherwise
                                                        // opacity: errors.host ? 1 : 0.6, // Make it more visible when error
                                                    },
                                                },
                                            }}
                                        />
                                    </Box>
                                </Grid>

                                {/* Cron Expression */}
                                <Grid item xs={12} sm={6}>
                                    <Box sx={{ mb: 1, }}>
                                        <Typography
                                            sx={{
                                                ...headerCss,
                                                color: theme.palette.text.secondary,
                                                mb: 1,
                                            }}
                                        >
                                            Storage Provider
                                        </Typography>

                                        <TextField
                                            fullWidth
                                            variant="outlined"
                                            // value={formData?.host || ""}
                                            // disabled={isDisabled}
                                            // onChange={handleChange}
                                            name="ovider"
                                            // error={errors.host}
                                            // helperText={errors.host ? "host is required" : ""}
                                            placeholder="Storage Provider"
                                            autoComplete="off"
                                            InputProps={{
                                                disableUnderline: true,
                                                style: {
                                                    backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                                                    color: theme.palette.text.primary,
                                                    borderRadius: "3px",
                                                    height: "36px",
                                                    // border: errors.host ? "1px solid #FF6A55" : "none",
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
                                                        // color: errors.host ? "#FF6A55" : undefined, // Red when error, default otherwise
                                                        // opacity: errors.host ? 1 : 0.6, // Make it more visible when error
                                                    },
                                                },
                                            }}
                                        />
                                    </Box>
                                </Grid>

                                {/* Timezone */}
                                <Grid item xs={12} sm={6}>
                                    <Box sx={{ mb: 1, }} >
                                        <Typography
                                            sx={{
                                                ...headerCss,
                                                color: theme.palette.text.secondary,
                                                mb: 1,
                                            }}
                                        >
                                            Logging System
                                        </Typography>
                                        <Autocomplete
                                            // value={input.apiName}
                                            options={["OpenAI", "Claude", "xAI"]}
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
                                                    placeholder="Logging System "
                                                    // error={input.hasError && !input.apiName}
                                                    // helperText={
                                                    //   input.hasError && !input.apiName && !isBelow1300
                                                    //     ? "api name is required"
                                                    //     : ""
                                                    // }

                                                    sx={{
                                                        "& .MuiOutlinedInput-root": {
                                                            borderRadius: "4px",
                                                            backgroundColor: "#404040",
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

                                {/* Max Concurrent Runs */}
                                <Grid item xs={12} sm={6}>
                                    <Box >
                                        <Typography
                                            sx={{
                                                ...headerCss,
                                                color: theme.palette.text.secondary,
                                                mb: 1,
                                            }}
                                        >
                                            Max Concurrent Runs
                                        </Typography>

                                        <TextField
                                            fullWidth
                                            variant="outlined"
                                            // value={formData?.host || ""}
                                            // disabled={isDisabled}
                                            // onChange={handleChange}
                                            name="Secrets Manager"
                                            // error={errors.host}
                                            // helperText={errors.host ? "host is required" : ""}
                                            placeholder="Secrets Manager"
                                            autoComplete="off"
                                            InputProps={{
                                                disableUnderline: true,
                                                style: {
                                                    backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                                                    color: theme.palette.text.primary,
                                                    borderRadius: "3px",
                                                    height: "36px",
                                                    // border: errors.host ? "1px solid #FF6A55" : "none",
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
                                                        // color: errors.host ? "#FF6A55" : undefined, // Red when error, default otherwise
                                                        // opacity: errors.host ? 1 : 0.6, // Make it more visible when error
                                                    },
                                                },
                                            }}
                                        />
                                    </Box>
                                </Grid>
                            </Grid>

                        </Box>

                    </Box>
                </Box>

                <Box sx={{ width: "calc(30% - 0.5rem)" }}>

                    <Box sx={{ mb: 3 }}>
                        <Box sx={{ width: '100%', display: 'flex', alignItems: "center", justifyContent: 'space-between', mb: 0.55 }}>
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M9 4H8.5V3C8.5 1.62 7.38 0.5 6 0.5C4.62 0.5 3.5 1.62 3.5 3V4H3C2.45 4 2 4.45 2 5V10C2 10.55 2.45 11 3 11H9C9.55 11 10 10.55 10 10V5C10 4.45 9.55 4 9 4ZM4.5 3C4.5 2.17 5.17 1.5 6 1.5C6.83 1.5 7.5 2.17 7.5 3V4H4.5V3ZM9 10H3V5H9V10ZM6 8.5C6.55 8.5 7 8.05 7 7.5C7 6.95 6.55 6.5 6 6.5C5.45 6.5 5 6.95 5 7.5C5 8.05 5.45 8.5 6 8.5Z" fill="white" />
                                </svg>

                                <Typography sx={{
                                    fontWeight: 800,
                                    fontSize: "11px"
                                }}>
                                    Secrets Configuration
                                </Typography>

                            </Box>

                            <Button

                                variant="outlined"
                                startIcon={<svg width="8" height="8" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M4.0013 7.33332V0.666656M0.667969 3.99999H7.33464" stroke="#A3A3A3" strokeLinecap="round" />
                                </svg>

                                }
                                sx={{
                                    textTransform: "capitalize",
                                    color: "#F5F5F5",
                                    borderColor: isDarkMode ? "#0098D1" : "#e0e0e0",
                                    backgroundColor: isDarkMode ? "#262626" : "#e0e0e0",
                                    "&:hover": {
                                        borderColor: isDarkMode ? "#505050" : "#d0d0d0",
                                        backgroundColor: isDarkMode ? "#505050" : "#d0d0d0",
                                    },
                                    height: "24px",
                                    border: "1px solid #A3A3A3",
                                    fontWeight: 400,
                                    fontSize: "11px",

                                }}
                                onClick={(e) => addConfigurations(e, "secret")}
                            >
                                <span style={{ paddingTop: "2px", display: "inline-block" }}>Add Secret</span>
                            </Button>

                        </Box>

                        <Grid container spacing={2} >
                            {/* Timezone */}
                            <Grid item xs={12} sm={6}>
                                <Box sx={{ mb: 1 }}>
                                    <Typography
                                        sx={{
                                            ...headerCss,
                                            color: theme.palette.text.secondary,
                                            mb: 1,
                                        }}
                                    >
                                        Secret Name
                                    </Typography>



                                </Box>
                            </Grid>

                            {/* Max Concurrent Runs */}
                            <Grid item xs={12} sm={6}>
                                <Box sx={{ mb: 1 }}>
                                    <Typography
                                        sx={{
                                            ...headerCss,
                                            color: theme.palette.text.secondary,
                                            mb: 1,
                                        }}
                                    >
                                        Source
                                    </Typography>



                                </Box>
                            </Grid>
                        </Grid>

                        {masterData?.secret?.map((_, index) => (
                            <Grid key={index} container spacing={2} sx={{ mb: 0.85 }}>
                                {/* Timezone */}
                                <Grid item xs={12} sm={6}>
                                    <Box sx={{ mb: 1 }}>



                                        <TextField
                                            fullWidth
                                            variant="outlined"
                                            // value={formData?.host || ""}
                                            // disabled={isDisabled}
                                            // onChange={handleChange}
                                            name="workflowName"
                                            // error={errors.host}
                                            // helperText={errors.host ? "host is required" : ""}
                                            placeholder="Timezone"
                                            autoComplete="off"
                                            InputProps={{
                                                disableUnderline: true,
                                                style: {
                                                    backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                                                    color: theme.palette.text.primary,
                                                    borderRadius: "3px",
                                                    height: "36px",
                                                    // border: errors.host ? "1px solid #FF6A55" : "none",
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
                                                        // color: errors.host ? "#FF6A55" : undefined, // Red when error, default otherwise
                                                        // opacity: errors.host ? 1 : 0.6, // Make it more visible when error
                                                    },
                                                },
                                            }}
                                        />
                                    </Box>
                                </Grid>

                                {/* Max Concurrent Runs */}
                                <Grid item xs={12} sm={6}>
                                    <Box sx={{ mb: 1 }}>



                                        <TextField
                                            fullWidth
                                            variant="outlined"
                                            // value={formData?.host || ""}
                                            // disabled={isDisabled}
                                            // onChange={handleChange}
                                            name="workflowName"
                                            // error={errors.host}
                                            // helperText={errors.host ? "host is required" : ""}
                                            placeholder="Max Concurrent Runs"
                                            autoComplete="off"
                                            InputProps={{
                                                disableUnderline: true,
                                                style: {
                                                    backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                                                    color: theme.palette.text.primary,
                                                    borderRadius: "3px",
                                                    height: "36px",
                                                    // border: errors.host ? "1px solid #FF6A55" : "none",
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
                                                        // color: errors.host ? "#FF6A55" : undefined, // Red when error, default otherwise
                                                        // opacity: errors.host ? 1 : 0.6, // Make it more visible when error
                                                    },
                                                },
                                            }}
                                        />
                                    </Box>
                                </Grid>
                            </Grid>
                        ))}



                        <Divider sx={{ mt: 3 }} />

                    </Box>

                    <Box sx={{ mb: 3 }}>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}>
                            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M6 11.25H5.25V9.375C5.2497 9.07672 5.13108 8.79075 4.92017 8.57983C4.70925 8.36892 4.42328 8.2503 4.125 8.25H2.625C2.32672 8.2503 2.04075 8.36892 1.82983 8.57983C1.61892 8.79075 1.5003 9.07672 1.5 9.375V11.25H0.75V9.375C0.750595 8.8779 0.948331 8.40133 1.29983 8.04983C1.65133 7.69833 2.1279 7.5006 2.625 7.5H4.125C4.6221 7.5006 5.09867 7.69833 5.45017 8.04983C5.80167 8.40133 5.9994 8.8779 6 9.375V11.25ZM3.375 3.75C3.67337 3.75 3.95952 3.86853 4.1705 4.0795C4.38147 4.29048 4.5 4.57663 4.5 4.875C4.5 5.17337 4.38147 5.45952 4.1705 5.6705C3.95952 5.88147 3.67337 6 3.375 6C3.07663 6 2.79048 5.88147 2.5795 5.6705C2.36853 5.45952 2.25 5.17337 2.25 4.875C2.25 4.57663 2.36853 4.29048 2.5795 4.0795C2.79048 3.86853 3.07663 3.75 3.375 3.75ZM3.375 3C2.87772 3 2.40081 3.19754 2.04917 3.54917C1.69754 3.90081 1.5 4.37772 1.5 4.875C1.5 5.37228 1.69754 5.84919 2.04917 6.20083C2.40081 6.55246 2.87772 6.75 3.375 6.75C3.87228 6.75 4.34919 6.55246 4.70083 6.20083C5.05246 5.84919 5.25 5.37228 5.25 4.875C5.25 4.37772 5.05246 3.90081 4.70083 3.54917C4.34919 3.19754 3.87228 3 3.375 3ZM10.5 3H8.25V1.875C8.25 1.46175 8.58637 1.125 9 1.125C9.41362 1.125 9.75 1.46175 9.75 1.875H10.5C10.5 1.04775 9.82725 0.375 9 0.375C8.17275 0.375 7.5 1.04775 7.5 1.875V3C7.08637 3 6.75 3.33675 6.75 3.75V6C6.75 6.41363 7.08637 6.75 7.5 6.75H10.5C10.9136 6.75 11.25 6.41363 11.25 6V3.75C11.25 3.33675 10.9136 3 10.5 3ZM10.5 6H7.5V3.75H10.5V6Z" fill="white" />
                            </svg>


                            <Typography sx={{ fontWeight: 800, fontSize: "11px" }}>
                                Access Control (RBAC)
                            </Typography>
                        </Box>

                        <Grid item xs={12} >
                            <Box sx={{ mb: 2 }}>
                                <Typography
                                    sx={{
                                        ...headerCss,
                                        color: theme.palette.text.secondary,
                                        mb: 1.5,
                                    }}
                                >
                                    Owner
                                </Typography>

                                <TextField
                                    fullWidth
                                    variant="outlined"
                                    // value={formData?.host || ""}
                                    // disabled={isDisabled}
                                    // onChange={handleChange}
                                    name="workme"
                                    // error={errors.host}
                                    // helperText={errors.host ? "host is required" : ""}
                                    placeholder="Databases Connected"
                                    autoComplete="off"
                                    InputProps={{
                                        disableUnderline: true,
                                        style: {
                                            backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                                            color: theme.palette.text.primary,
                                            borderRadius: "3px",
                                            height: "36px",
                                            // border: errors.host ? "1px solid #FF6A55" : "none",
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
                                                // color: errors.host ? "#FF6A55" : undefined, // Red when error, default otherwise
                                                // opacity: errors.host ? 1 : 0.6, // Make it more visible when error
                                            },
                                        },
                                    }}
                                />
                            </Box>
                        </Grid>

                        {/* Cron Expression */}
                        <Grid item xs={12} >
                            <Box sx={{ mb: 2 }}>
                                <Typography
                                    sx={{
                                        ...headerCss,
                                        color: theme.palette.text.secondary,
                                        mb: 1,
                                    }}
                                >
                                    Editors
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

                        <Grid item xs={12} >
                            <Box sx={{ mb: 2 }} >
                                <Typography
                                    sx={{
                                        ...headerCss,
                                        color: theme.palette.text.secondary,
                                        mb: 1,
                                    }}
                                >
                                    Viewers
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

                        {/* Max Concurrent Runs */}
                        <Grid item xs={12} >

                            <Box>
                                <Typography
                                    sx={{
                                        ...headerCss,
                                        color: theme.palette.text.secondary,
                                        mb: 1,
                                    }}
                                >
                                    Authentication Type
                                </Typography>

                                <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>

                                    <Box sx={{ width: "calc(50% - 4px)" }}>
                                        <Autocomplete
                                            // value={input.apiName}
                                            options={["OpenAI", "Claude", "xAI"]}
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
                                                    placeholder="Schedule Type"
                                                    // error={input.hasError && !input.apiName}
                                                    // helperText={
                                                    //   input.hasError && !input.apiName && !isBelow1300
                                                    //     ? "api name is required"
                                                    //     : ""
                                                    // }

                                                    sx={{

                                                        "& .MuiOutlinedInput-root": {
                                                            borderRadius: "4px",
                                                            backgroundColor: "#404040",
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
                                    <Box sx={{ width: "calc(50% - 4px)" }}>
                                        <FormControlLabel
                                            control={
                                                <Checkbox
                                                    defaultChecked
                                                    icon={<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M0.667969 15.3333V0.666656H15.3346V15.3333H0.667969ZM1.58464 14.4167H14.418V1.58332H1.58464V14.4167Z" fill="#A3A3A3" />
                                                    </svg>
                                                    }
                                                    checkedIcon={<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M6.71797 11.2157L12.581 5.35266L11.9329 4.70366L6.71797 9.91766L4.10547 7.30516L3.45647 7.95416L6.71797 11.2157ZM2.1493 15.3333C1.72702 15.3333 1.37472 15.1922 1.09239 14.9098C0.810052 14.6275 0.66858 14.2749 0.667969 13.852V2.14799C0.667969 1.72571 0.809441 1.37341 1.09239 1.09107C1.37533 0.80874 1.72764 0.667268 2.1493 0.666656H13.8542C14.2759 0.666656 14.6282 0.808129 14.9111 1.09107C15.1941 1.37402 15.3352 1.72632 15.3346 2.14799V13.8529C15.3346 14.2746 15.1935 14.6269 14.9111 14.9098C14.6288 15.1928 14.2762 15.3339 13.8533 15.3333H2.1493ZM2.1493 14.4167H13.8542C13.9948 14.4167 14.124 14.358 14.242 14.2407C14.3599 14.1233 14.4186 13.9938 14.418 13.852V2.14799C14.418 2.00682 14.3593 1.87727 14.242 1.75932C14.1246 1.64138 13.9951 1.58271 13.8533 1.58332H2.1493C2.00814 1.58332 1.87858 1.64199 1.76064 1.75932C1.64269 1.87666 1.58402 2.00621 1.58464 2.14799V13.8529C1.58464 13.9935 1.6433 14.1227 1.76064 14.2407C1.87797 14.3586 2.00722 14.4173 2.14839 14.4167" fill="#A3A3A3" />
                                                    </svg>
                                                    }
                                                    sx={{
                                                        color: "#A3A3A3", // Unchecked color
                                                        '&.Mui-checked': {
                                                            color: "#A3A3A3", // Checked color
                                                        },
                                                        '& .MuiSvgIcon-root': {
                                                            fontSize: 20, // Smaller checkbox

                                                        },
                                                        ml: 1
                                                    }}
                                                />
                                            }
                                            label="Audit Logging Enabled"
                                            sx={{
                                                color: "#A3A3A3",
                                                '.MuiFormControlLabel-label': {
                                                    mt: 0.5,
                                                    fontWeight: 500,
                                                    fontSize: "11px"

                                                },
                                                my: 0
                                            }}
                                        />
                                    </Box>
                                </Box>
                            </Box>

                        </Grid>
                        <Divider sx={{ mt: 3 }} />

                    </Box>

                    <Box sx={{ mb: 3 }}>
                        <Box sx={{ width: '100%', display: 'flex', alignItems: "center", justifyContent: 'space-between', mb: 1.5 }}>
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                <svg width="12" height="10" viewBox="0 0 12 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M10.205 0.5C10.9 1.855 11.175 3.42 11 5C10.9 6.58 10.35 8.145 9.41495 9.5L8.64995 9C9.45495 7.785 9.92495 6.4 9.99995 5C10.17 3.6 9.94495 2.215 9.34995 1L10.205 0.5ZM2.58495 0.5L3.34995 1C2.54495 2.215 2.07495 3.6 1.99995 5C1.82995 6.4 2.05995 7.785 2.64995 9L1.80495 9.5C1.10495 8.145 0.824951 6.585 0.999951 5C1.09995 3.42 1.64995 1.855 2.58495 0.5ZM6.03995 4.34L7.19995 2.725H8.46495L6.57495 5.225L7.67495 7.685H6.54495L5.85495 6L4.63995 7.665H3.37995L5.32995 5.105L4.26495 2.725H5.39995L6.03995 4.34Z" fill="white" />
                                </svg>


                                <Typography sx={{
                                    fontWeight: 800,
                                    fontSize: "11px"
                                }}>
                                    Environment Variables
                                </Typography>

                            </Box>

                            <Button

                                variant="outlined"
                                startIcon={<svg width="8" height="8" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M4.0013 7.33332V0.666656M0.667969 3.99999H7.33464" stroke="#A3A3A3" strokeLinecap="round" />
                                </svg>

                                }
                                sx={{
                                    textTransform: "capitalize",
                                    color: "#F5F5F5",
                                    borderColor: isDarkMode ? "#0098D1" : "#e0e0e0",
                                    backgroundColor: isDarkMode ? "#262626" : "#e0e0e0",
                                    "&:hover": {
                                        borderColor: isDarkMode ? "#505050" : "#d0d0d0",
                                        backgroundColor: isDarkMode ? "#505050" : "#d0d0d0",
                                    },
                                    height: "24px",
                                    border: "1px solid #A3A3A3",
                                    fontWeight: 400,
                                    fontSize: "11px",

                                }}
                                onClick={(e) => addConfigurations(e, "environment")}
                            >
                                <span style={{ paddingTop: "2px", display: "inline-block" }}>Add Env Variable</span>
                            </Button>
                        </Box>

                        <Grid container spacing={2} >
                            {/* Timezone */}
                            <Grid item xs={12} sm={6}>
                                <Box sx={{ mb: 1.5 }}>
                                    <Typography
                                        sx={{
                                            ...headerCss,
                                            color: theme.palette.text.secondary,
                                            mb: 1,
                                        }}
                                    >
                                        Key
                                    </Typography>



                                </Box>
                            </Grid>

                            {/* Max Concurrent Runs */}
                            <Grid item xs={12} sm={6}>
                                <Box sx={{ mb: 1 }}>
                                    <Typography
                                        sx={{
                                            ...headerCss,
                                            color: theme.palette.text.secondary,
                                            mb: 1,
                                        }}
                                    >
                                        Value
                                    </Typography>



                                </Box>
                            </Grid>
                        </Grid>

                        {masterData?.environment?.map((_, index) => (
                            <Grid key={index} container spacing={2} >
                                {/* Timezone */}
                                <Grid item xs={12} sm={6}>
                                    <Box sx={{ mb: 0 }}>


                                        <TextField
                                            fullWidth
                                            variant="outlined"
                                            // value={formData?.host || ""}
                                            // disabled={isDisabled}
                                            // onChange={handleChange}
                                            name="workflowName"
                                            // error={errors.host}
                                            // helperText={errors.host ? "host is required" : ""}
                                            placeholder="Timezone"
                                            autoComplete="off"
                                            InputProps={{
                                                disableUnderline: true,
                                                style: {
                                                    backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                                                    color: theme.palette.text.primary,
                                                    borderRadius: "3px",
                                                    height: "36px",
                                                    // border: errors.host ? "1px solid #FF6A55" : "none",
                                                },
                                            }}
                                            sx={{
                                                mb: 1.84,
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
                                                        // color: errors.host ? "#FF6A55" : undefined, // Red when error, default otherwise
                                                        // opacity: errors.host ? 1 : 0.6, // Make it more visible when error
                                                    },
                                                },
                                            }}
                                        />

                                    </Box>
                                </Grid>

                                {/* Max Concurrent Runs */}
                                <Grid item xs={12} sm={6}>
                                    <Box sx={{ mb: 0 }}>


                                        <TextField
                                            fullWidth
                                            variant="outlined"
                                            // value={formData?.host || ""}
                                            // disabled={isDisabled}
                                            // onChange={handleChange}
                                            name="workflowName"
                                            // error={errors.host}
                                            // helperText={errors.host ? "host is required" : ""}
                                            placeholder="Max Concurrent Runs"
                                            autoComplete="off"
                                            InputProps={{
                                                disableUnderline: true,
                                                style: {
                                                    backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                                                    color: theme.palette.text.primary,
                                                    borderRadius: "3px",
                                                    height: "36px",
                                                    // border: errors.host ? "1px solid #FF6A55" : "none",
                                                },
                                            }}
                                            sx={{
                                                mb: 1.84,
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
                                                        // color: errors.host ? "#FF6A55" : undefined, // Red when error, default otherwise
                                                        // opacity: errors.host ? 1 : 0.6, // Make it more visible when error
                                                    },
                                                },
                                            }}
                                        />

                                    </Box>
                                </Grid>
                            </Grid>
                        ))}




                    </Box>
                </Box>
            </Box >
            <Box sx={{ display: "flex", alignItems: "center", gap: 2, mt: 2 }}>
                <Button variant='contained' sx={{
                    height: "31px",
                    borderRadius: "3px", background: "#0098D1",
                    fontWeight: 500, fontSize: "12px", color: "#F5F5F5",
                    textTransform: "capitalize"

                }}>
                    Save
                </Button>
                <Button variant='contained' sx={{
                    height: "31px", borderRadius: "3px", background: "#353535", fontWeight: 500, fontSize: "12px", color: "#F5F5F5",
                    textTransform: "capitalize"
                }}>
                    Cancel
                </Button>
            </Box>
        </Box>
    );
};

export default ScheduleExecution;
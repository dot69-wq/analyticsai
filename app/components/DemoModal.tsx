'use client';

import theme from '@/theme';
import {
    Box,
    Button,
    Dialog,
    Grid,
    TextField,
    Typography,
} from '@mui/material';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import React, { ChangeEvent, FormEvent, useState } from 'react';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import dayjs from 'dayjs';
import { emailRegex } from '@/constants/Regex';
import { AxiosPost } from '@/api';
import { showAlert } from '@/store/slices/alertSlice';
import { AxiosError } from 'axios';
import { useDispatch } from 'react-redux';

interface DemoModalProps {
    open: boolean;
    onClose: () => void;
}
const headerCss = {
    fontWeight: 500,
    fontSize: "15px"

}

const initialObj = {
    full_name: '',
    work_email: "",
    company_name: '',
    preferred_datetime: ''
}

const resInitialObj = {
    full_name: '',
    work_email: "",
    preferred_datetime: ''
}

// ✅ Make SVG scalable instead of fixed 29px
const CustomCalendarIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
        width="1em"
        height="1em"
        viewBox="0 0 29 29"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path
            d="M19.3333 2.41669V7.25002M9.66667 2.41669V7.25002M25.375 14.5C25.375 9.94339 25.375 7.66448 23.9588 6.24952C22.5427 4.83456 20.265 4.83335 15.7083 4.83335H13.2917C8.73504 4.83335 6.45613 4.83335 5.04117 6.24952C3.62621 7.66569 3.625 9.94339 3.625 14.5V16.9167C3.625 21.4733 3.625 23.7522 5.04117 25.1672C6.45733 26.5821 8.73504 26.5834 13.2917 26.5834M3.625 12.0834H25.375"
            stroke="#828282"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M22.0725 22.5971L20.5416 21.75V19.656M25.3749 21.75C25.3749 23.0319 24.8657 24.2613 23.9593 25.1677C23.0528 26.0741 21.8235 26.5834 20.5416 26.5834C19.2597 26.5834 18.0303 26.0741 17.1239 25.1677C16.2175 24.2613 15.7083 23.0319 15.7083 21.75C15.7083 20.4681 16.2175 19.2388 17.1239 18.3323C18.0303 17.4259 19.2597 16.9167 20.5416 16.9167C21.8235 16.9167 23.0528 17.4259 23.9593 18.3323C24.8657 19.2388 25.3749 20.4681 25.3749 21.75Z"
            stroke="#828282"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

export default function DemoModal(props: DemoModalProps) {
    const { open, onClose } = props;
    const dispatch = useDispatch();

    const [formData, setFormData] = useState(initialObj);
    const [errors, setErrors] = useState(resInitialObj);

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setErrors({ ...errors, [e.target.name]: "" });
    };

    const onSubmit = async (e: FormEvent) => {
        e.preventDefault();
        //setIsSubmitting(true);
        const formErrors = { ...resInitialObj }; // ⬅️ clone instead of referencing

        if (!formData.full_name) {
            formErrors.full_name = "Full Name is required.";
        }

        if (!formData.work_email) {
            formErrors.work_email = "work email is required.";
        } else if (!emailRegex.test(formData.work_email)) {
            formErrors.work_email = "Invalid email format.";
        }

        if (!formData.preferred_datetime) {
            formErrors.preferred_datetime = "preffered date time is required.";
        }

        setErrors(formErrors);

        if (!formErrors.full_name && !formErrors.work_email && !formErrors.preferred_datetime) {
            try {
                const res = await AxiosPost({
                    endPoint: "demobooking",
                    payload: formData,
                });

                if (res?.data?.status === "success") {
                    dispatch(showAlert({ message: res?.data?.message, severity: "success" }));
                    onCloseHelper();
                }
            } catch (error) {
                const err = error as AxiosError<{ message: string }>;

                dispatch(
                    showAlert({
                        message: err.response?.data?.message || "Something went wrong",
                        severity: "error",
                    })
                );
            } finally {
                // setIsSubmitting(false);
                onClose()
            }
        } else {
            //setIsSubmitting(false);
        }
    };

    const onCloseHelper = () => {
        setFormData(initialObj);
        setErrors(resInitialObj);
        onClose();
    }

    return (
        <Dialog open={open} onClose={onCloseHelper} fullWidth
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
                    bgcolor: "#fff",
                    boxShadow: "none",
                    '--Paper-shadow': 'none',
                    '--Paper-overlay': 'none',
                    p: 5,
                    borderRadius: "10px",
                    width: "739px",
                },
            }}>


            <Typography sx={{
                fontWeight: 700,
                fontSize: "28.02px",
                color: '#015E8F',
                fontFamily: "var(--font-plus-jakarta-sans)"
            }}>
                Book a Demo
            </Typography>

            <Box sx={{ mt: 2, mb: 4 }}>
                <Typography sx={{
                    fontWeight: 400,
                    fontSize: "18px",
                    color: "#171717",
                    fontFamily: "var(--font-poppins)"
                }}>
                    See how Solvio can help your team analyze smarter and move faster.
                    Schedule a quick demo with our product experts.
                </Typography>
            </Box>

            <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                    <Box sx={{ mb: 1 }}>
                        <Typography
                            sx={{
                                ...headerCss,
                                color: "#171717",
                                mb: 1,
                            }}
                        >
                            Full Name
                        </Typography>

                        <TextField
                            fullWidth
                            variant="outlined"
                            value={formData?.full_name || ""}
                            onChange={handleChange}
                            name="full_name"
                            error={!!errors.full_name}
                            helperText={errors.full_name ? "name is required" : ""}
                            placeholder="Full Name"
                            autoComplete="new-password"   // ✅ disables browser suggestion reliably

                            InputProps={{
                                disableUnderline: true,
                                style: {
                                    backgroundColor: "#F3F3F3",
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
                                    color: "#a0a0a0",
                                    fontSize: "12px",
                                },
                                "& .MuiOutlinedInput-root": {
                                    borderRadius: "4px",
                                    backgroundColor: "#404040",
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
                <Grid item xs={12} sm={6}>
                    <Box sx={{ mb: 1 }}>
                        <Typography
                            sx={{
                                ...headerCss,
                                color: "#171717",
                                mb: 1,
                            }}
                        >
                            Work Email
                        </Typography>

                        <TextField
                            fullWidth
                            variant="outlined"
                            value={formData?.work_email || ""}
                            onChange={handleChange}
                            name="work_email"
                            error={!!errors.work_email}
                            helperText={errors.work_email}
                            placeholder="Work Email"
                            autoComplete="new-password"   // ✅ disables browser suggestion reliably
                            InputProps={{
                                disableUnderline: true,
                                style: {
                                    backgroundColor: "#F3F3F3",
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
                                    color: "#a0a0a0",
                                    fontSize: "12px",
                                },
                                "& .MuiOutlinedInput-root": {
                                    borderRadius: "4px",
                                    backgroundColor: "#404040",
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
                <Grid item xs={12} sm={6}>
                    <Box sx={{ mb: 1 }}>
                        <Typography
                            sx={{
                                ...headerCss,
                                color: "#171717",
                                mb: 1,
                            }}
                        >
                            Company Name
                        </Typography>

                        <TextField
                            fullWidth
                            variant="outlined"
                            value={formData?.company_name || ""}
                            onChange={handleChange}
                            name="company_name"
                            //error={errors.port}
                            // helperText={errors.port ? "port is required" : ""}
                            placeholder="Company Name"
                            autoComplete="off"
                            InputProps={{
                                disableUnderline: true,
                                style: {
                                    backgroundColor: "#F3F3F3",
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
                                    color: "#a0a0a0",
                                    fontSize: "12px",
                                },
                                "& .MuiOutlinedInput-root": {
                                    borderRadius: "4px",
                                    backgroundColor: "#404040",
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
                <Grid item xs={12} sm={6}>
                    <Box sx={{ mb: 1 }}>
                        <Typography
                            sx={{
                                ...headerCss,
                                color: "#171717",
                                mb: 1,
                            }}
                        >
                            Preferred Date & Time
                        </Typography>
                       <LocalizationProvider dateAdapter={AdapterDayjs}>
  <DateTimePicker
    ampm={false}
    label={null}
    value={formData.preferred_datetime ? dayjs(formData.preferred_datetime) : null}
    onChange={(newValue) => {
      const newDate = newValue ? newValue.format("YYYY-MM-DD HH:mm") : "";

      setFormData((prev) => ({
        ...prev,
        preferred_datetime: newDate,
      }));

      setErrors((prev) => ({
        ...prev,
        preferred_datetime: newDate ? "" : "preferred date time is required.",
      }));
    }}
    minDateTime={dayjs()}
    slots={{
      openPickerIcon: CustomCalendarIcon,
    }}
    slotProps={{
      textField: {
        fullWidth: true,
        variant: "outlined",
        //error: !!errors.preferred_datetime,
        helperText: errors.preferred_datetime,
        InputProps: {
          disableUnderline: true,
          placeholder: "Preferred Date & Time",
          sx: {
            fontWeight: 400,
            fontSize: "12px",
          },
          style: {
            backgroundColor: "#F3F3F3",
            color: theme.palette.text.primary,
            borderRadius: "3px",
            height: "36px",
          },
        },
        sx: {
          "& .MuiOutlinedInput-root": {
            borderRadius: "4px",
            backgroundColor: "#404040",
          },
          "& .MuiInputBase-input": {
            fontSize: "12px !important",
            color: theme.palette.text.primary,
            padding: "6px 10px",
          },
          "& .MuiInputBase-input::placeholder": {
            fontSize: "12px",
            opacity: 0.7,
          },
          "& .MuiSvgIcon-root": {
            fontSize: "18px",
          },
           "& .MuiFormHelperText-root": {
            color: '#f44336',
          },
        },
      },
    }}
  />
</LocalizationProvider>

                    </Box>
                </Grid>
            </Grid>

            <Box sx={{ display: "flex", alignItems: "center", gap: 2, mt: 3 }}>
                <Button variant='contained' sx={{
                    height: "31px",
                    borderRadius: "3px", background: "#0098D1",
                    fontWeight: 500, fontSize: "15px", color: "#F5F5F5",
                    textTransform: "capitalize"

                }}
                    onClick={onSubmit}
                >
                    Book My Demo
                </Button>
                <Button variant='outlined' sx={{
                    height: "31px", borderRadius: "3px",
                    //background: "#545454",
                    fontWeight: 500, fontSize: "15px", color: "#7B7B7B",
                    textTransform: "capitalize"

                }}
                    onClick={onCloseHelper}
                >
                    Close
                </Button>
            </Box>
        </Dialog >
    );
}

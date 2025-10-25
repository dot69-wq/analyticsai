"use client";
import { ChangeEvent, useEffect, useState } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  InputAdornment,
  Link,
  IconButton,
  useTheme,
} from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";
import { AxiosPost } from "@/api";
import { showAlert } from "@/store/slices/alertSlice";
import { useDispatch } from "react-redux";
import { emailRegex, passwordRegex } from "@/constants/Regex";
import { useRouter } from "next/navigation";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import LeftCommonScreen from "../leftCommonScreen/Component";
import VerifyOtp from "../otp/Component";
import NextLink from "next/link";
import { AxiosError } from "axios";

// Animation variants
const containerVariants = {
  hidden: { opacity: 0, x: 20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 0.77, 0.47, 0.97],
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 10,
      staggerChildren: 0.1,
    },
  },
};

const buttonVariants = {
  hover: {
    scale: 1.02,
    transition: {
      type: "spring",
      stiffness: 300,
    },
  },
  tap: {
    scale: 0.98,
  },
};

const passwordToggleVariants = {
  hidden: { rotate: 90, opacity: 0 },
  visible: { rotate: 0, opacity: 1 },
};

export const defaultCredentails = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
  otp: "",
};

const defaultError = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
};

export default function RegisterPage() {
  const router = useRouter();
  const theme = useTheme();
  const isDarkMode = theme.palette.mode === "dark";
  const dispatch = useDispatch();

  const [credentials, setCredentials] = useState(defaultCredentails);
  const [errors, setErrors] = useState(defaultError);
  const [emailVerified, setEmailVerified] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [confirmShowPassword, setConfirmShowPassword] = useState(false);
  const [isOtpState, setIsOtpState] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleVerifyEmail = async () => {
    setIsSubmitting(true);
    const newErrors = {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    };

    if (!credentials.name) newErrors.name = "Name is required.";
    if (!credentials.email) newErrors.email = "Email is required.";
    else if (!emailRegex.test(credentials.email))
      newErrors.email = "Invalid email format.";
    if (!credentials.password) newErrors.password = "Password is required.";
    else if (!passwordRegex.test(credentials.password))
      newErrors.password =
        "Password must be at least 8 characters long, include an uppercase letter, a number, and a special character.";

    if (!credentials.confirmPassword) {
      newErrors.confirmPassword = "Confirm password is required.";
    } else if (credentials.password !== credentials.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    setErrors(newErrors);

    if (
      !newErrors.name &&
      !newErrors.email &&
      !newErrors.password &&
      !newErrors.confirmPassword
    ) {
      setIsOtpState(true);
      const payload = { email: credentials.email, requestFrom: "register" };

      try {
        const res = await AxiosPost({ endPoint: "send-otp", payload });
        if (res.status === 200) {
          dispatch(
            showAlert({ message: "Otp sent successfully", severity: "success" })
          );
        }
      } catch (err) {
        console.log("err", err);
        dispatch(
          showAlert({ message: "Error in sending otp ", severity: "error" })
        );
      } finally {
        setIsSubmitting(false);
      }
    } else {
      setIsSubmitting(false);
    }
  };

  const handleVerifyOTP = async () => {
    const payload = { email: credentials.email, otp: credentials.otp };

    try {
      const res = await AxiosPost({ endPoint: "verify-otp", payload });
      if (res.status === 200) {
        setEmailVerified(true);
        dispatch(showAlert({ message: "Otp Verified", severity: "success" }));
        await handleRegister();
      }
    } catch (err) {
      console.log("err", err);
      dispatch(
        showAlert({ message: "Error in sending otp ", severity: "error" })
      );
    }
  };

  const handleRegister = async () => {
    const payload = {
      email: credentials.email,
      password: credentials.password,
      name: credentials.name,
    };

    try {
      const res = await AxiosPost({ endPoint: "register", payload });
      if (res.status === 201) {
        router.push("/auth/login");
      }
    } catch (err) {
      console.log("err", err);
      setTimeout(() => {
        const error = err as AxiosError<{ message?: string }>; // Type assertion

        setIsOtpState(false);

        if (error.response?.data?.message?.includes("Email")) {
          const errors = {
            name: "",
            email: error.response?.data?.message,
            password: "",
            confirmPassword: "",
          };
          setErrors(errors);
        } else if (error.response?.data?.message?.includes("Password")) {
          const errors = {
            name: "",
            email: "",
            password: error.response?.data?.message,
            confirmPassword: "",
          };
          setErrors(errors);
        } else {
          dispatch(
            showAlert({
              message:
                error.response?.data?.message || "Error in creating user",
              severity: "error",
              autoClose: 7000,
            })
          );
        }
      }, 1000);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const toggleConfirmPasswordVisibility = () => {
    setConfirmShowPassword((prev) => !prev);
  };

  useEffect(() => {
    setCredentials((prev) => ({ ...prev, otp: "" }));
    // if (!isOtpState) {
    //   setCredentials(defaultCredentails);
    // }
  }, [isOtpState]);

  const otpProps = {
    handleVerifyOTP,
    handleVerifyEmail,
    credentials,
    handleChange,
    setCredentials,
    isSubmitting,
  };

  return (
    <Box sx={{ display: "flex", bgcolor: theme.palette.background.default }}>
      <LeftCommonScreen />

      <AnimatePresence mode="wait">
        {isOtpState ? (
          <VerifyOtp {...otpProps} />
        ) : (
          <Box
            component={motion.div}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              //minHeight: "100vh",
              bgcolor: isDarkMode ? "#1B1B1B" : "#f5f5f5",
              width: "50%",
              //p: 12,
            }}
          >
            <Box
              component={motion.div}
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              sx={{
                width: "100%",
                color: theme.palette.text.primary,
                maxWidth: "500px",
              }}
            >
              <motion.div variants={itemVariants}>
                <Typography
                  sx={{
                    fontWeight: 700,
                    fontSize: "30px",
                    lineHeight: "100%",
                    letterSpacing: "0%",
                  }}
                >
                  Sign Up
                </Typography>
                <Typography
                  sx={{
                    fontWeight: 700,
                    fontSize: "14px",
                    lineHeight: "100%",
                    letterSpacing: "0%",
                    margin: "1.5rem 0 3.25rem 0",
                    color: theme.palette.text.secondary,
                  }}
                >
                  And lets get started with your free trial
                </Typography>
              </motion.div>

              <motion.div variants={itemVariants}>
                <Box sx={{ mb: 4 }}>
                  <Typography
                    sx={{
                      fontWeight: 700,
                      fontSize: "14px",
                      lineHeight: "100%",
                      letterSpacing: "0%",
                      color: theme.palette.text.secondary,
                      mb: 2,
                    }}
                  >
                    Username
                  </Typography>

                  <TextField
                    fullWidth
                    name="name"
                    variant="filled"
                    value={credentials.name}
                    onChange={handleChange}
                    error={!!errors.name}
                    helperText={errors.name}
                    placeholder="Your Name"
                    autoComplete="off"
                    InputProps={{
                      disableUnderline: true,
                      style: {
                        backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                        color: theme.palette.text.primary,
                        borderRadius: "14px",
                        border: errors.name ? "1px solid #FF6A55" : "none", // Add red border when there's an error
                      },
                    }}
                    sx={{
                      input: {
                        color: theme.palette.text.primary,
                      },
                      "& .MuiFilledInput-input": {
                        padding: "18px 15px",
                      },
                      "& .MuiFormHelperText-root.Mui-error": {
                        color: "#FF6A55", // Force red (or use theme.palette.error.main)
                      },
                    }}
                  />
                </Box>
              </motion.div>

              <motion.div variants={itemVariants}>
                <Box sx={{ mb: 4 }}>
                  <Typography
                    sx={{
                      fontWeight: 700,
                      fontSize: "14px",
                      lineHeight: "100%",
                      letterSpacing: "0%",
                      color: theme.palette.text.secondary,
                      mb: 2,
                    }}
                  >
                    Email
                  </Typography>

                  <TextField
                    fullWidth
                    name="email"
                    autoComplete="off"
                    variant="filled"
                    value={credentials.email}
                    onChange={handleChange}
                    //disabled={emailVerified}
                    error={!!errors.email}
                    helperText={errors.email}
                    placeholder="Your Email"
                    inputProps={{
                      autoComplete: "new-password",
                      style: {
                        WebkitBoxShadow: `0 0 0px 1000px ${isDarkMode ? "#404040" : "#e0e0e0"
                          } inset`,
                        WebkitTextFillColor: theme.palette.text.primary,
                        borderRadius: "14px",
                        caretColor: theme.palette.text.primary,
                        transition: "background-color 5000s ease-in-out 0s",
                      },
                    }}
                    InputProps={{
                      disableUnderline: true,
                      style: {
                        backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                        color: emailVerified
                          ? theme.palette.success.main
                          : theme.palette.text.primary,
                        borderRadius: "14px",
                        border: errors.email ? "1px solid #FF6A55" : "none", // Add red border when there's an error
                      },
                    }}
                    sx={{
                      "& .MuiFilledInput-root": {
                        backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                        borderRadius: "14px",
                        "&:before, &:after": {
                          borderBottom: "none",
                        },
                      },
                      "& input": {
                        color: theme.palette.text.primary,
                        padding: "18px 15px",
                        borderRadius: "14px",
                      },
                      "& .MuiFormHelperText-root.Mui-error": {
                        color: "#FF6A55", // Force red (or use theme.palette.error.main)
                      },
                    }}
                  />
                </Box>
              </motion.div>

              <motion.div variants={itemVariants}>
                <Box sx={{ mb: 4 }}>
                  <Typography
                    sx={{
                      fontWeight: 700,
                      fontSize: "14px",
                      lineHeight: "100%",
                      letterSpacing: "0%",
                      color: theme.palette.text.secondary,
                      mb: 2,
                    }}
                  >
                    Password
                  </Typography>

                  <TextField
                    fullWidth
                    name="password"
                    variant="filled"
                    type={showPassword ? "text" : "password"}
                    value={credentials.password}
                    onChange={handleChange}
                    error={!!errors.password}
                    helperText={errors.password}
                    autoComplete="off"
                    placeholder="Your Password (make sure no one looking)"
                    InputProps={{
                      disableUnderline: true,
                      style: {
                        backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                        color: theme.palette.text.primary,
                        borderRadius: "14px",
                        border: errors.password ? "1px solid #FF6A55" : "none", // Add red border when there's an error
                      },
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={togglePasswordVisibility}
                            edge="end"
                          >
                            <AnimatePresence mode="wait" initial={false}>
                              {showPassword ? (
                                <motion.div
                                  key="visible"
                                  variants={passwordToggleVariants}
                                  initial="hidden"
                                  animate="visible"
                                  exit="hidden"
                                >
                                  <VisibilityOff
                                    sx={{
                                      color: theme.palette.text.primary,
                                      mr: 1,
                                    }}
                                  />
                                </motion.div>
                              ) : (
                                <motion.div
                                  key="hidden"
                                  variants={passwordToggleVariants}
                                  initial="hidden"
                                  animate="visible"
                                  exit="hidden"
                                >
                                  <Visibility
                                    sx={{
                                      color: theme.palette.text.primary,
                                      mr: 1,
                                    }}
                                  />
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      input: {
                        color: theme.palette.text.primary,
                      },
                      "& .MuiFilledInput-input": {
                        padding: "18px 15px",
                      },
                      "& .MuiFormHelperText-root.Mui-error": {
                        color: "#FF6A55", // Force red (or use theme.palette.error.main)
                      },
                    }}
                  />
                </Box>
              </motion.div>

              <motion.div variants={itemVariants}>
                <Box sx={{ mb: 5 }}>
                  <Typography
                    sx={{
                      fontWeight: 700,
                      fontSize: "14px",
                      lineHeight: "100%",
                      letterSpacing: "0%",
                      color: theme.palette.text.secondary,
                      mb: 2,
                    }}
                  >
                    Confirm Password
                  </Typography>

                  <TextField
                    fullWidth
                    name="confirmPassword"
                    variant="filled"
                    type={confirmShowPassword ? "text" : "password"}
                    value={credentials.confirmPassword}
                    onChange={handleChange}
                    error={!!errors.confirmPassword}
                    helperText={errors.confirmPassword}
                    autoComplete="off"
                    placeholder="Your Password (make sure no one looking)"
                    InputProps={{
                      disableUnderline: true,
                      style: {
                        backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                        color: theme.palette.text.primary,
                        borderRadius: "14px",
                        border: errors.confirmPassword ? "1px solid #FF6A55" : "none", // Add red border when there's an error
                      },
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={toggleConfirmPasswordVisibility}
                            edge="end"
                          >
                            <AnimatePresence mode="wait" initial={false}>
                              {confirmShowPassword ? (
                                <motion.div
                                  key="visible"
                                  variants={passwordToggleVariants}
                                  initial="hidden"
                                  animate="visible"
                                  exit="hidden"
                                >
                                  <VisibilityOff
                                    sx={{
                                      color: theme.palette.text.primary,
                                      mr: 1,
                                    }}
                                  />
                                </motion.div>
                              ) : (
                                <motion.div
                                  key="hidden"
                                  variants={passwordToggleVariants}
                                  initial="hidden"
                                  animate="visible"
                                  exit="hidden"
                                >
                                  <Visibility
                                    sx={{
                                      color: theme.palette.text.primary,
                                      mr: 1,
                                    }}
                                  />
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      input: {
                        color: theme.palette.text.primary,
                      },
                      "& .MuiFilledInput-input": {
                        padding: "18px 15px",
                      },
                      "& .MuiFormHelperText-root.Mui-error": {
                        color: "#FF6A55", // Force red (or use theme.palette.error.main)
                      },
                    }}
                  />
                </Box>
              </motion.div>

              <motion.div variants={itemVariants}>
                <Button
                  component={motion.button}
                  variants={buttonVariants}
                  whileHover="hover"
                  whileTap="tap"
                  type="submit"
                  fullWidth
                  variant="contained"
                  disabled={isSubmitting}
                  sx={{
                    bgcolor: theme.palette.primary.main,
                    color: "white",
                    fontWeight: "bold",
                    p: 1.75,
                    textTransform: "none",
                    borderRadius: "14px",
                    mb: 5,
                    "&:hover": {
                      bgcolor: isDarkMode ? "#015a7a" : "#0280b3",
                    },
                    "&.Mui-disabled": {
                      bgcolor: isDarkMode ? "#404040" : "#e0e0e0",
                      color: isDarkMode ? "#707070" : "#a0a0a0",
                    },
                  }}
                  onClick={handleVerifyEmail}
                >
                  {isSubmitting ? (
                    <motion.span
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                    >
                      Signing Up...
                    </motion.span>
                  ) : (
                    "Sign Up"
                  )}
                </Button>
              </motion.div>

              <motion.div variants={itemVariants}>
                <Typography
                  variant="body2"
                  align="center"
                  sx={{
                    color: theme.palette.text.secondary,
                    fontWeight: 700,
                    fontSize: "14px",
                    lineHeight: "100%",
                    letterSpacing: "0%",
                  }}
                >
                  Already have an account?
                  <Link
                    component={NextLink}
                    prefetch={true}
                    href="/auth/login"
                    underline="hover"
                    sx={{
                      fontWeight: "bold",
                      color: theme.palette.primary.main,
                      marginLeft: 0.5,
                      "&:hover": {
                        color: isDarkMode ? "#90caf9" : "#015a7a",
                      },
                    }}
                  >
                    Sign In
                  </Link>
                </Typography>
              </motion.div>
            </Box>
          </Box>
        )}
      </AnimatePresence>
    </Box>
  );
}

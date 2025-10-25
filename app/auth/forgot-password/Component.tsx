"use client";
import { ChangeEvent, useState } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Link,
  useTheme,
} from "@mui/material";
import NextLink from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { AxiosPost } from "@/api";
import { useDispatch } from "react-redux";
import { showAlert } from "@/store/slices/alertSlice";
import { emailRegex } from "@/constants/Regex";
import LeftCommonScreen from "../leftCommonScreen/Component";
import NewPassword from "./NewPassword";
import VerifyOtp from "../otp/Component";
import { defaultCredentails } from "../register/Component";

// Animation variants (matching login page)
export const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      when: "beforeChildren",
    },
  },
};

export const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 10,
    },
  },
};

export const buttonVariants = {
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

const defaultError = {
  email: "",
};

export default function ForgotPasswordPage() {
  const dispatch = useDispatch();
  const theme = useTheme();
  const isDarkMode = theme.palette.mode === "dark";

  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [isNewPassword, setIsNewPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [credentials, setCredentials] = useState(defaultCredentails);
  const [isOtpState, setIsOtpState] = useState(false);
  // const [emailVerified, setEmailVerified] = useState(false);
  const [errors, setErrors] = useState(defaultError);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    setEmailError("");
  };

  const handleResetPass = async () => {
    setIsSubmitting(true);
    if (!email) {
      setEmailError("Email is required.");
      setIsSubmitting(false);
    } else if (!emailRegex.test(email)) {
      setEmailError("Invalid email format.");
      setIsSubmitting(false);
    } else {
      setEmailError("");
      setIsOtpState(true);
      const payload = { email: email, requestFrom: "register" };

      try {
        const res = await AxiosPost({ endPoint: "send-otp", payload });
        if (res.status === 200) {
          dispatch(
            showAlert({
              message: "Otp sent successfully",
              severity: "success",
            })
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
    }
  };

  const handleVerifyOTP = async () => {
    const payload = { email: email, otp: credentials.otp };

    try {
      const res = await AxiosPost({ endPoint: "verify-otp", payload });
      if (res.status === 200) {
        //setEmailVerified(true);
        dispatch(showAlert({ message: "Otp Verified", severity: "success" }));
        setIsNewPassword(true);
        if (res.data?.token) {
          sessionStorage.setItem("token", res?.data?.token);
        }
      }
    } catch (err) {
      console.log("err", err);
      dispatch(
        showAlert({ message: "Error in sending otp ", severity: "error" })
      );
    }
  };

  const handleVerifyEmail = async () => {
    setIsSubmitting(true);
    const newErrors = { email: "" };

    if (!credentials.email) newErrors.email = "Email is required.";
    else if (!emailRegex.test(credentials.email))
      newErrors.email = "Invalid email format.";

    setErrors(newErrors);

    if (!newErrors.email) {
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

  const handleChangeOtp = (e: ChangeEvent<HTMLInputElement>) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const otpProps = {
    handleVerifyOTP,
    handleVerifyEmail,
    credentials,
    handleChange: handleChangeOtp,
    setCredentials,
    isSubmitting,
  };

  return (
    <Box sx={{ display: "flex", bgcolor: theme.palette.background.default }}>
      <LeftCommonScreen />

      <AnimatePresence mode="wait">
        {isNewPassword ? (
          <motion.div
            key="newPassword"
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              //minHeight: "100vh",
              backgroundColor: isDarkMode ? "#1B1B1B" : "#f5f5f5",
              width: "50%",
              //padding: 12,
              flex: 1,
            }}
          >
            <NewPassword email={email} />
          </motion.div>
        ) : isOtpState ? (
          <VerifyOtp {...otpProps} />
        ) : (
          <Box
            component={motion.div}
            key="forgotPassword"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 10 }}
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              //minHeight: "100vh",
              bgcolor: isDarkMode ? "#1B1B1B" : "#f5f5f5",
              width: "50%",
              //p: 12,
              flex: 1,
            }}
          >
            <Box
              component={motion.div}
              variants={containerVariants}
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
                  Forgot Password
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
                  Please enter your email to receive a verification code
                </Typography>
              </motion.div>

              <AnimatePresence>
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
                      variant="filled"
                      value={email}
                      onChange={handleChange}
                      error={!!emailError}
                      helperText={emailError}
                      placeholder="Your Email"
                      autoComplete="off"
                      InputProps={{
                        disableUnderline: true,
                        style: {
                          backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                          color: theme.palette.text.primary,
                          borderRadius: "14px",
                          border: emailError ? "1px solid #FF6A55" : "none", // Add red border when there's an error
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
              </AnimatePresence>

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
                    p: 2,
                    textTransform: "none",
                    borderRadius: "14px",
                    mb: 3,
                    "&:hover": {
                      bgcolor: isDarkMode ? "#015a7a" : "#0280b3",
                    },
                    "&.Mui-disabled": {
                      bgcolor: isDarkMode ? "#404040" : "#e0e0e0",
                      color: isDarkMode ? "#707070" : "#a0a0a0",
                    },
                  }}
                  onClick={handleResetPass}
                >
                  {isSubmitting ? (
                    <motion.span
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                    >
                      Sending...
                    </motion.span>
                  ) : (
                    "Submit"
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
                  Back to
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

"use client";
import {
  Box,
  TextField,
  Button,
  Typography,
  Checkbox,
  FormControlLabel,
  InputAdornment,
  IconButton,
  Link,
  useTheme,
} from "@mui/material";
import { GitHub, Visibility, VisibilityOff } from "@mui/icons-material";
import { ChangeEvent, FormEvent, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { AxiosPost } from "@/api";
import { showAlert } from "@/store/slices/alertSlice";
import { setLoginState } from "@/store/slices/loginState";
import { emailRegex, passwordRegex } from "@/constants/Regex";
import LeftCommonScreen from "../leftCommonScreen/Component";
import NextLink from "next/link";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      when: "beforeChildren",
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

export default function LoginPage() {
  const dispatch = useDispatch();
  const router = useRouter();
  const theme = useTheme();
  const isDarkMode = theme.palette.mode === "dark";

  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const onLogin = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const formErrors = { email: "", password: "" };

    if (!credentials.email) {
      formErrors.email = "Email is required.";
    } else if (!emailRegex.test(credentials.email)) {
      formErrors.email = "Invalid email format.";
    }

    if (!credentials.password) {
      formErrors.password = "Password is required.";
    } else if (!passwordRegex.test(credentials.password)) {
      formErrors.password =
        "Password must be at least 8 characters, with 1 uppercase letter and 1 number.";
    }

    setErrors(formErrors);

    if (!formErrors.email && !formErrors.password) {
      try {
        const res = await AxiosPost({
          endPoint: "login",
          payload: credentials,
        });

        if (res?.status === 200) {
          const user = res.data.data.user;
          sessionStorage.setItem("token", res?.data?.data?.token);

          dispatch(
            setLoginState({
              isLoggedIn: true,
              user: {
                email: user.email,
                firstName: user.firstName,
                lastName: user.lastName,
                org_id: user.org_id,
              },
            })
          );

          router.push(`/${user.email}/dashboard`);
        }
      } catch (err) {
        console.log(err);
        dispatch(showAlert({ message: "Error in login", severity: "error" }));
      } finally {
        setIsSubmitting(false);
      }
    } else {
      setIsSubmitting(false);
    }
  };

  return (
    <Box sx={{ display: "flex", bgcolor: theme.palette.background.default }}>
      <LeftCommonScreen />

      <Box
        component={motion.div}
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
              Hey, good to see you!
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
              Let&apos;s get you back in — just log in below
            </Typography>
          </motion.div>

          <form onSubmit={onLogin}>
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
                  value={credentials.email}
                  onChange={handleChange}
                  error={!!errors.email}
                  helperText={errors.email}
                  placeholder="Your Email"
                  autoComplete="new-password"   // ✅ disables browser suggestion reliably
                  InputProps={{
                    disableUnderline: true,
                    style: {
                      backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                      color: theme.palette.text.primary,
                      borderRadius: "14px",
                      border: errors.email ? "1px solid #FF6A55" : "none", // Add red border when there's an error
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
              <Box>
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
                      border: errors.email ? "1px solid #FF6A55" : "none", // Add red border when there's an error
                    },
                    endAdornment: (
                      <InputAdornment position="end">
  <IconButton
    onClick={togglePasswordVisibility}
    edge="end"
    sx={{
      padding: 0,            // remove default IconButton padding
      width: 36,             // optional: fixed size
      height: 36,            // optional: fixed size
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      mr: 1
    }}
  >
    <AnimatePresence mode="wait" initial={false}>
      {showPassword ? (
        <motion.div
          key="visible"
          initial={{ opacity: 0, rotate: -90 }}
          animate={{ opacity: 1, rotate: 0 }}
          exit={{ opacity: 0, rotate: 90 }}
          transition={{ duration: 0.2 }}
          style={{ display: "flex", alignItems: "center", justifyContent: "center" }}
        >
          <VisibilityOff
            sx={{ color: theme.palette.text.primary, fontSize: 20, 
              //mr: 1
             }}
          />
        </motion.div>
      ) : (
        <motion.div
          key="hidden"
          initial={{ opacity: 0, rotate: 90 }}
          animate={{ opacity: 1, rotate: 0 }}
          exit={{ opacity: 0, rotate: -90 }}
          transition={{ duration: 0.2 }}
          style={{ display: "flex", alignItems: "center", justifyContent: "center" }}
        >
          <Visibility
            sx={{ color: theme.palette.text.primary, fontSize: 20,
               //mr: 1 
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
                    mb: 1,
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
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                mb={4}
              >
                <FormControlLabel
                  control={
                    <Checkbox
                      sx={{
                        color: theme.palette.text.secondary,
                        "&.Mui-checked": {
                          color: theme.palette.primary.main,
                        },
                      }}
                    />
                  }
                  label={
                    <Typography
                      variant="body2"
                      color={theme.palette.text.secondary}
                    >
                      Remember Me
                    </Typography>
                  }
                />
                <Link
                  component={NextLink}
                  prefetch={true}
                  href="/auth/forgot-password"
                  underline="hover"
                  sx={{
                    color: theme.palette.text.primary,
                    fontSize: "0.85rem",
                    "&:hover": {
                      color: theme.palette.primary.main,
                    },
                  }}
                >
                  <Typography>Forgot your password?</Typography>
                </Link>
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
                  p: 2,
                  textTransform: "none",
                  borderRadius: "14px",
                  "&:hover": {
                    bgcolor: isDarkMode ? "#015a7a" : "#0280b3",
                  },
                  "&.Mui-disabled": {
                    bgcolor: isDarkMode ? "#404040" : "#e0e0e0",
                    color: isDarkMode ? "#707070" : "#a0a0a0",
                  },
                }}
              >
                {isSubmitting ? (
                  <motion.span
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                  >
                    Logging In...
                  </motion.span>
                ) : (
                  "Log Me In"
                )}
              </Button>
            </motion.div>
          </form>

          <motion.div variants={itemVariants}>
            <Typography
              variant="body2"
              align="center"
              sx={{
                my: 5,
                color: theme.palette.text.secondary,
                fontWeight: 700,
                fontSize: "14px",
                lineHeight: "100%",
                letterSpacing: "0%",
              }}
            >
              Or jump back in with
            </Typography>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Box display="flex" justifyContent="space-between" gap={2} mb={5}>
              <Button
                component={motion.button}
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
                fullWidth
                variant="outlined"
                startIcon={
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g clipPath="url(#clip0_1_43)">
                      <path
                        d="M6.96721 0.65784C4.9689 1.35107 3.24556 2.66685 2.05032 4.41191C0.855082 6.15696 0.250946 8.23932 0.326651 10.3531C0.402355 12.4669 1.15391 14.5007 2.47092 16.1558C3.78794 17.8108 5.60099 19 7.64377 19.5485C9.2999 19.9758 11.035 19.9946 12.7 19.6032C14.2083 19.2644 15.6028 18.5397 16.7469 17.5C17.9376 16.3849 18.802 14.9664 19.2469 13.3969C19.7305 11.6901 19.8166 9.89524 19.4985 8.15003H10.1985V12.0078H15.5844C15.4768 12.6231 15.2461 13.2104 14.9062 13.7345C14.5663 14.2585 14.1242 14.7086 13.6063 15.0578C12.9486 15.4929 12.2072 15.7856 11.4297 15.9172C10.6499 16.0622 9.85011 16.0622 9.07033 15.9172C8.28 15.7538 7.53236 15.4276 6.87502 14.9594C5.819 14.2119 5.02608 13.1499 4.6094 11.925C4.18567 10.6772 4.18567 9.32441 4.6094 8.07659C4.906 7.20193 5.39632 6.40555 6.04377 5.7469C6.7847 4.97932 7.72273 4.43065 8.75495 4.16108C9.78718 3.89152 10.8737 3.91148 11.8953 4.21878C12.6934 4.46376 13.4232 4.8918 14.0266 5.46878C14.6339 4.86461 15.2401 4.25888 15.8453 3.65159C16.1578 3.32503 16.4985 3.01409 16.8063 2.67971C15.8853 1.82265 14.8042 1.15574 13.625 0.717215C11.4777 -0.0624883 9.12811 -0.0834421 6.96721 0.65784Z"
                        fill={isDarkMode ? "white" : "#1B1B1B"}
                      />
                    </g>
                  </svg>
                }
                sx={{
                  backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                  color: theme.palette.text.primary,
                  textTransform: "none",
                  border: "none",
                  p: 2,
                  borderRadius: "12px",
                  "&:hover": {
                    backgroundColor: isDarkMode ? "#505050" : "#d0d0d0",
                  },
                }}
              >
                Google
              </Button>
              <Button
                component={motion.button}
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
                fullWidth
                variant="outlined"
                startIcon={
                  <GitHub
                    sx={{
                      color: theme.palette.text.primary,
                    }}
                  />
                }
                sx={{
                  backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                  color: theme.palette.text.primary,
                  textTransform: "none",
                  border: "none",
                  p: 2,
                  borderRadius: "12px",
                  "&:hover": {
                    backgroundColor: isDarkMode ? "#505050" : "#d0d0d0",
                  },
                }}
              >
                Github
              </Button>
            </Box>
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
              New around here?
              <Link
                component={NextLink}
                prefetch={true}
                href="/auth/register"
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
                Create an account
              </Link>
            </Typography>
          </motion.div>
        </Box>
      </Box>
    </Box>
  );
}

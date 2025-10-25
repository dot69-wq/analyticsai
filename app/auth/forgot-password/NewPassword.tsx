import { VisibilityOff, Visibility } from "@mui/icons-material";
import {
  Box,
  Button,
  IconButton,
  InputAdornment,
  Link,
  TextField,
  Typography,
  useTheme,
  // useMediaQuery,
} from "@mui/material";
import NextLink from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import React, { useState, ChangeEvent } from "react";
import { passwordRegex } from "@/constants/Regex";
import { AxiosPost } from "@/api";
import { useDispatch } from "react-redux";
import { showAlert } from "@/store/slices/alertSlice";
import { useRouter } from "next/navigation";
import { itemVariants, buttonVariants, containerVariants } from "./Component";
import { AxiosError } from "axios";

const passwordToggleVariants = {
  hidden: { rotate: 90, opacity: 0 },
  visible: { rotate: 0, opacity: 1 },
};

interface newPassType {
  email: string;
}

const NewPassword = (props: newPassType) => {
  const { email } = props;
  const theme = useTheme();
  const router = useRouter();
  const dispatch = useDispatch();
  const isDarkMode = theme.palette.mode === "dark";
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [displayError, setDisplayError] = useState("");

  const [passwords, setPasswords] = useState({
    newPassword: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({
    newPassword: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState<{
    newPassword: boolean;
    confirmPassword: boolean;
  }>({
    newPassword: false,
    confirmPassword: false,
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setPasswords({ ...passwords, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    const newErrors = { newPassword: "", confirmPassword: "" };

    if (!passwords.newPassword) {
      newErrors.newPassword = "New password is required.";
    } else if (!passwordRegex.test(passwords.newPassword)) {
      newErrors.newPassword =
        "Password must be at least 8 characters long, include an uppercase letter, a number, and a special character.";
    }

    if (!passwords.confirmPassword) {
      newErrors.confirmPassword = "Confirm password is required.";
    } else if (passwords.confirmPassword !== passwords.newPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    setErrors(newErrors);

    if (!newErrors.newPassword && !newErrors.confirmPassword) {
      try {
        const res = await AxiosPost({
          endPoint: "reset-password",
          payload: { email: email, newPassword: passwords.newPassword },
        });
        if (res?.status === 200) {
          dispatch(
            showAlert({
              message: "Password reset successfully",
              severity: "success",
            })
          );
          router.push("/auth/login");
        }
      } catch (err) {
        console.log("err", err);
        const error = err as AxiosError<{ message?: string }>; // Type assertion
        setDisplayError(
          error.response?.data?.message || "Error in resetting password"
        );
        setIsSubmitting(false);
      }
    } else {
      setIsSubmitting(false);
    }
  };

  return (
    <Box
      component={motion.div}
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        width: "50%",
        flex: 1,
      }}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 10 }}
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
            Set new password
          </Typography>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Typography
            sx={{
              fontWeight: 700,
              fontSize: "14px",
              lineHeight: "100%",
              letterSpacing: "0%",
              margin: displayError
                ? "1.5rem 0 1.25rem 0"
                : "1.5rem 0 3.25rem 0",
              color: isDarkMode
                ? "rgba(255,255,255,0.8)"
                : theme.palette.text.secondary,
            }}
          >
            Your new password must be different from previous password
          </Typography>
        </motion.div>

        <Typography sx={{ mb: 3, color: "#ff3333", fontSize: "14px" }}>
          {displayError}
        </Typography>

        {/* New Password Field */}
        <motion.div variants={itemVariants}>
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
            name="newPassword"
            variant="filled"
            type={showPassword.newPassword ? "text" : "password"}
            autoComplete="off"
            placeholder="Your Password (make sure no one looking)"
            InputProps={{
              disableUnderline: true,
              style: {
                backgroundColor: isDarkMode
                  ? "rgba(255,255,255,0.1)"
                  : "rgba(0,0,0,0.05)",
                color: theme.palette.text.primary,
                borderRadius: "14px",
                border: errors.newPassword ? "1px solid #FF6A55" : "none", // Add red border when there's an error
              },
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() =>
                      setShowPassword((val) => ({
                        ...val,
                        newPassword: !showPassword.newPassword,
                      }))
                    }
                    edge="end"
                    sx={{
                      color: theme.palette.text.primary,
                    }}
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {showPassword.newPassword ? (
                        <motion.div
                          key="visible"
                          variants={passwordToggleVariants}
                          initial="hidden"
                          animate="visible"
                          exit="hidden"
                        >
                          <VisibilityOff sx={{ mr: 1 }} />
                        </motion.div>
                      ) : (
                        <motion.div
                          key="hidden"
                          variants={passwordToggleVariants}
                          initial="hidden"
                          animate="visible"
                          exit="hidden"
                        >
                          <Visibility sx={{ mr: 1 }} />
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
            value={passwords.newPassword}
            onChange={handleChange}
            error={!!errors.newPassword}
            helperText={errors.newPassword}
          />
        </motion.div>

        {/* Confirm Password Field */}
        <motion.div variants={itemVariants} style={{ marginTop: "1rem" }}>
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
            type={showPassword.confirmPassword ? "text" : "password"}
            autoComplete="off"
            placeholder="Your Password (make sure no one looking)"
            InputProps={{
              disableUnderline: true,
              style: {
                backgroundColor: isDarkMode
                  ? "rgba(255,255,255,0.1)"
                  : "rgba(0,0,0,0.05)",
                color: theme.palette.text.primary,
                borderRadius: "14px",
                border: passwords.confirmPassword ? "1px solid #FF6A55" : "none", // Add red border when there's an error
              },
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() =>
                      setShowPassword((val) => ({
                        ...val,
                        confirmPassword: !showPassword.confirmPassword,
                      }))
                    }
                    edge="end"
                    sx={{
                      color: theme.palette.text.primary,
                    }}
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {showPassword.confirmPassword ? (
                        <motion.div
                          key="visible"
                          variants={passwordToggleVariants}
                          initial="hidden"
                          animate="visible"
                          exit="hidden"
                        >
                          <VisibilityOff sx={{ mr: 1 }} />
                        </motion.div>
                      ) : (
                        <motion.div
                          key="hidden"
                          variants={passwordToggleVariants}
                          initial="hidden"
                          animate="visible"
                          exit="hidden"
                        >
                          <Visibility sx={{ mr: 1 }} />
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
            value={passwords.confirmPassword}
            onChange={handleChange}
            error={!!errors.confirmPassword}
            helperText={errors.confirmPassword}
          />
        </motion.div>

        {/* Reset Password Button */}
        <motion.div variants={itemVariants} style={{ marginTop: "2rem" }}>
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
              bgcolor: isDarkMode ? "#00DFFC" : theme.palette.primary.main,
              color: isDarkMode ? "#0A0F24" : "white",
              fontWeight: "bold",
              p: 2,
              textTransform: "none",
              borderRadius: "14px",
              mb: 3,
              "&:hover": {
                bgcolor: isDarkMode ? "#00c7e6" : theme.palette.primary.dark,
              },
              "&.Mui-disabled": {
                bgcolor: isDarkMode
                  ? "rgba(0,223,252,0.5)"
                  : "rgba(1,106,145,0.5)",
                color: isDarkMode
                  ? "rgba(10,15,36,0.5)"
                  : "rgba(255,255,255,0.7)",
              },
            }}
            onClick={handleSubmit}
          >
            {isSubmitting ? (
              <motion.span
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                Resetting...
              </motion.span>
            ) : (
              "Reset Password"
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
                color: isDarkMode ? "#00DFFC" : theme.palette.primary.main,
                marginLeft: 0.5,
                "&:hover": {
                  color: isDarkMode ? "#00c7e6" : theme.palette.primary.dark,
                },
              }}
            >
              Sign In
            </Link>
          </Typography>
        </motion.div>
      </Box>
    </Box>
  );
};

export default NewPassword;

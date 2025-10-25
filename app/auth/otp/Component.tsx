"use client";
import { Box, Button, Typography, Link, useTheme } from "@mui/material";
import { motion } from "framer-motion";
import { Dispatch, SetStateAction } from "react";
import OTP from "./OTP";

export interface AuthCredentials {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  otp: string;
}

interface otpType {
  handleVerifyOTP: () => Promise<void>;
  handleVerifyEmail: () => Promise<void>;
  credentials: AuthCredentials;
  setCredentials: Dispatch<SetStateAction<AuthCredentials>>;
  isSubmitting: boolean;
}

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

export default function VerifyOtp(props: otpType) {
  const {
    handleVerifyOTP,
    handleVerifyEmail,
    credentials,
    setCredentials,
    isSubmitting,
  } = props;

  const theme = useTheme();
  const isDarkMode = theme.palette.mode === "dark";

  return (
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
        //bgcolor: isDarkMode ? "#1B1B1B" : "#f5f5f5",
        bgcolor: theme.palette.background.default,
        width: "50%",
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
            OTP Verification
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
            We have sent you One Time Password to your email.
          </Typography>
        </motion.div>

        <motion.div variants={itemVariants}>
          <OTP credentials={credentials} setCredentials={setCredentials} />
        </motion.div>

        <motion.div variants={itemVariants}>
          <Button
            component={motion.button}
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
            fullWidth
            variant="contained"
            disabled={isSubmitting}
            onClick={handleVerifyOTP}
            sx={{
              bgcolor: theme.palette.primary.main,
              color: "white",
              fontWeight: "bold",
              p: 2,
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
          >
            {isSubmitting ? (
              <motion.span
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                Sending...
              </motion.span>
            ) : (
              "Verify OTP"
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
            Didn&apos;t receive OTP?
            <Link
              onClick={handleVerifyEmail}
              underline="hover"
              sx={{
                fontWeight: "bold",
                color: theme.palette.primary.main,
                marginLeft: 0.5,
                cursor: "pointer",
                "&:hover": {
                  color: isDarkMode ? "#90caf9" : "#015a7a",
                },
              }}
            >
              Resend OTP
            </Link>
          </Typography>
        </motion.div>
      </Box>
    </Box>
  );
}

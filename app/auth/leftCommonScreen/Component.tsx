"use client";
import { Box, useTheme } from "@mui/material";
import { motion } from "framer-motion";
import Image from "next/image";
import { useRouter } from "next/navigation";

const containerVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 0.77, 0.47, 0.97], // Custom cubic-bezier for smoothness
    },
  },
  exit: {
    opacity: 0,
    x: -50,
    transition: {
      duration: 0.6,
      ease: "easeInOut",
    },
  },
};

const logoVariants = {
  hidden: { scale: 0.9, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      delay: 0.3,
      duration: 0.8,
      type: "spring",
      stiffness: 100,
      damping: 10,
    },
  },
};

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 1,
      ease: "easeInOut",
    },
  },
};

export default function LeftCommonScreen() {
  const theme = useTheme();
  const isDarkMode = theme.palette.mode === "dark";
  const router = useRouter();

  return (
    <Box
      component={motion.div}
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={containerVariants}
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        px: 2,
        bgcolor: isDarkMode ? "#000000" : "#016A91",
        width: "50%",
        flex: 1,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Animated overlay */}
      <Box
        component={motion.div}
        variants={overlayVariants}
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: isDarkMode
            ? "rgba(0, 0, 0, 0.7)"
            : "rgba(1, 106, 145, 0.8)",
          zIndex: 1,
        }}
      />

      {/* Content container with staggered animations */}
      <Box
        sx={{
          position: "relative",
          zIndex: 2,
          textAlign: "center",
          color: "white",
          width: "100%",
          maxWidth: "500px",
        }}
      >
        <motion.div variants={logoVariants}>
          <Image
            src="/mainLogo.png"
            alt="Logo"
            width={388.8021240234375}
            height={123.94662475585938}
            priority
            style={{
              cursor: "pointer",
            }}
            onClick={() => {
              router.push("/home")
            }}
          />
        </motion.div>

        {/* <AnimatePresence>
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{
              y: 0,
              opacity: 1,
              transition: {
                delay: 0.6,
                duration: 0.6,
                ease: [0.16, 0.77, 0.47, 0.97],
              },
            }}
          >
            <Typography
              variant="h5"
              component="p"
              sx={{
                mt: 4,
                fontWeight: 300,
                letterSpacing: "0.5px",
                lineHeight: 1.5,
              }}
            >
              Welcome to our AI-powered analytics platform
            </Typography>
          </motion.div>
        </AnimatePresence> */}

        {/* Optional decorative animated elements */}
        {/* <AnimatePresence>
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0, opacity: 0 }}
              animate={{
                scale: 1,
                opacity: 0.3,
                transition: {
                  delay: 0.8 + i * 0.2,
                  duration: 0.8,
                  type: "spring",
                  stiffness: 50,
                  damping: 10
                }
              }}
              style={{
                position: "absolute",
                backgroundColor: "white",
                borderRadius: "50%",
                width: `${100 + i * 100}px`,
                height: `${100 + i * 100}px`,
                top: `${i * 10}%`,
                left: `${i * 15}%`,
                zIndex: 0,
                filter: "blur(20px)"
              }}
            />
          ))}
        </AnimatePresence> */}
      </Box>
    </Box>
  );
}

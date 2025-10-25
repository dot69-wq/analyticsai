"use client";
import React from "react";
import {
  Box,
  Typography,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  useTheme,
} from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";

const items = [
  "Passwords are encrypted at rest",
  "Password field masked, with a toggle to show or hide visibility",
  "Test connection uses credentials in-memory only",
  "Access restricted to Admins (role-based UI access)",
];

const SecurityRequirements = () => {
  const theme = useTheme();
  const isDarkMode = theme.palette.mode === "dark";

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
    hover: {
      scale: 1.02,
      transition: { duration: 0.2 },
    },
  };

  const iconVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { type: "spring", stiffness: 200, damping: 10 },
    },
    hover: { scale: 1.1, transition: { duration: 0.3 } },
  };

  return (
    <Box
      component={motion.div}
      // initial="hidden"
      animate="visible"
      variants={containerVariants}
      sx={{
        borderRadius: "16px",
        p: { xs: 2, sm: 3 },
        width: "100%",
        maxWidth: { xs: "100%" },
        // sm: 325
        minWidth: "320px",
        mt: { xs: 2, sm: 4 },
        mx: { xs: 0, sm: 2 },
        flex: 1,
        bgcolor: isDarkMode ? "#262626" : "#f9f9f9",
        color: isDarkMode ? "#fff" : "#111",
        boxShadow: isDarkMode
          ? "none"
          : "rgba(100, 100, 111, 0.2) 0px 7px 29px 0px",
      }}
    >
      {/* Header */}
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        flexDirection={{ xs: "column", sm: "row" }}
        gap={{ xs: 1, sm: 0 }}
      >
        <Typography
          component={motion.div}
          variants={itemVariants}
          sx={{
            fontWeight: 700,
            fontSize: { xs: "14px", sm: "16px" },
            color: isDarkMode ? "#F5F5F5" : "#111",
            textAlign: { xs: "center", sm: "left" },
            width: { xs: "100%", sm: "auto" },


          }}
        >
          Security Requirements
        </Typography>
        <Box display="flex" alignItems="center" gap={1}>
          <motion.div variants={iconVariants} whileHover="hover">
            {/* Shield Icon */}
            <svg
              width={24}
              height={24}
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M11.998 2C8.98997 2 7.03997 4.019 4.73397 4.755C3.79597 5.055 3.32697 5.204 3.13697 5.415C2.94697 5.625 2.89197 5.934 2.78097 6.55C1.59097 13.146 4.19097 19.244 10.391 21.618C11.056 21.873 11.389 22 12.001 22C12.613 22 12.947 21.872 13.613 21.617C19.812 19.244 22.409 13.146 21.219 6.55C21.108 5.934 21.052 5.625 20.862 5.414C20.672 5.203 20.204 5.054 19.266 4.755C16.959 4.019 15.006 2 11.998 2Z"
                stroke={isDarkMode ? "#A3A3A3" : "#555"}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M9 13C9 13 10 13 11 15C11 15 14.177 10 17 9"
                stroke={isDarkMode ? "#A3A3A3" : "#555"}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>
        </Box>
      </Box>

      {/* List */}
      <List sx={{ p: 0, mt: { xs: 2, sm: 3 } }}>
        <AnimatePresence>
          {items.map((text, idx) => (
            <ListItem
              component={motion.li}
              key={idx}
              variants={itemVariants}
              whileHover="hover"
              sx={{
                bgcolor: isDarkMode ? "#2b2b2b" : "#ffffff",
                mt: idx === 0 ? 0 : { xs: 1.5, sm: 2 },
                borderRadius: "8px",
                px: { xs: 1.5, sm: 2 },
                py: { xs: 1, sm: 1.5 },
                border: isDarkMode ? "none" : "1px solid #e0e0e0",

              }}
            >
              <ListItemIcon
                sx={{
                  color: "#00e676",
                  minWidth: { xs: "28px", sm: "32px" },
                  mt: 1,
                }}
              >
                <motion.div variants={iconVariants} whileHover="hover">
                  {/* Shield Check Icon */}
                  <svg
                    width={16}
                    height={16}
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M7 8.295L5.705 7L5 7.705L7 9.705L11 5.705L10.295 5L7 8.295Z"
                      fill="#319F43"
                    />
                    <path
                      d="M8 15L4.912 13.3535C4.0316 12.8852 3.29536 12.186 2.78232 11.3309C2.26929 10.4759 1.99883 9.49718 2 8.5V2C2 1.73478 2.10536 1.48043 2.2929 1.29289C2.48043 1.10536 2.73479 1 3 1H13C13.2652 1 13.5196 1.10536 13.7071 1.29289C13.8946 1.48043 14 1.73478 14 2V8.5C14.0012 9.49718 13.7307 10.4759 13.2177 11.3309C12.7047 12.186 11.9684 12.8852 11.088 13.3535L8 15ZM3 2V8.5C2.99945 9.31585 3.22094 10.1165 3.64074 10.816C4.06054 11.5156 4.66282 12.0877 5.383 12.471L8 13.8665L10.617 12.4715C11.3373 12.0881 11.9396 11.5159 12.3594 10.8163C12.7792 10.1167 13.0007 9.31593 13 8.5V2H3Z"
                      fill="#319F43"
                    />
                  </svg>
                </motion.div>
              </ListItemIcon>
              <ListItemText
                primaryTypographyProps={{
                  color: isDarkMode ? "#fff" : "#222",

                  fontWeight: 400,
                  fontSize: "11px",
                  lineHeight: "125%"

                }}
                primary={text}
              />
            </ListItem>
          ))}
        </AnimatePresence>
      </List>
    </Box>
  );
};

export default SecurityRequirements;

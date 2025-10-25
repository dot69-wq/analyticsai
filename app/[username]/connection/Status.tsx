import React from "react";
import { Box, Typography, useTheme } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { motion } from "framer-motion";

interface StatusComponentProps {
  databaseUrl?: string;
  databaseName?: string;
  timestamp?: string;
  latency?: number;
  authMethod?: string;
  ref?: React.RefObject<HTMLDivElement | null>;
}

const StatusComponent: React.FC<StatusComponentProps> = ({
  databaseUrl = "db.snowflake.com",
  databaseName = "analytics_db",
  timestamp = "June 2, 2025, 6:11 PM",
  latency = 143,
  authMethod = "OAuth",
  ref
}) => {
  const theme = useTheme();
  const isDarkMode = theme.palette.mode === "dark";

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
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
      ref={ref}
      component={motion.div}
      sx={{
        display: "flex",
        gap: 1,
        p: 2,
        alignItems: "center",
        borderRadius: "6px",
        width: "100%",
        bgcolor: isDarkMode ? "#404040" : "#e0e0e0",
        mt: 3,
        // height: "100%",
        transition: 'height 0.2s ease',
        overflow: 'hidden',
      }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <motion.div variants={iconVariants} whileHover="hover">
        <CheckCircleIcon color="success" />
      </motion.div>

      <motion.div variants={itemVariants}>
        <Typography variant="body1" component="span">
          <span
            style={{
              fontWeight: 700,
              fontSize: "14px",
              color: theme.palette.text.primary,
            }}
          >
            Test Status:
          </span>{" "}
          <span
            style={{
              fontWeight: 400,
              fontSize: "14px",
              color: theme.palette.text.primary,
            }}
          >
            Connected successfully to {databaseUrl} ({databaseName})
          </span>
        </Typography>
        <Box
          component={motion.div}
          variants={itemVariants}
          sx={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: 1.5,
            color: "text.secondary",
            fontSize: "0.875rem",
          }}
        >
          <Typography
            variant="body2"
            sx={{
              color: theme.palette.text.secondary,
              fontSize: "12px",
            }}
          >
            {timestamp}
            <span> | Latency: {latency}ms</span>
            <span> | Auth: {authMethod}</span>
          </Typography>
        </Box>
      </motion.div>
    </Box>

  );
};

export default StatusComponent;

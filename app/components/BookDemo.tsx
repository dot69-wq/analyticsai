"use client";

import React, { useState } from "react";
import { Box, Typography, Button, useTheme, useMediaQuery } from "@mui/material";
import DemoModal from "./DemoModal";

export default function BookDemo() {
  const theme = useTheme();
  const isBelowXl = useMediaQuery(theme.breakpoints.down("xl"));
  
  // Calculate responsive values (20% reduction when below xl)
  const headingFontSize = isBelowXl ? "33.34px" : "46.67px";
  const subHeadingFontSize = isBelowXl ? "16px" : "26.25px";
  const buttonPaddingX = isBelowXl ? 3.2 : 4;
  const buttonPaddingY = isBelowXl ? 1 : 1.2;

   const [open, setOpen] = useState(false);
  
      const onClose = () => {
          setOpen(false)
      }

  return (
    <Box
      sx={{
        backgroundColor: "#0089BC",
        color: "#fff",
        textAlign: "center",
        py: isBelowXl ? 8 : 10, // Adjust padding for smaller screens
        px: 2,
      }}
    >
      {/* Heading */}
      <Typography
        sx={{
          fontWeight: 700,
          fontSize: headingFontSize,
          mb: isBelowXl ? 1 : 2,
          lineHeight: 1.2,
          fontFamily: "var(--font-plus-jakarta-sans)"
        }}
      >
        Your Ai–Powered Analytics Engine Awaits
      </Typography>

      {/* Subtitle */}
      <Typography
        sx={{
          fontWeight: 700,
          fontSize: subHeadingFontSize,
          mb: isBelowXl ? 3 : 4,
          lineHeight: 1.3,
          fontFamily: "var(--font-plus-jakarta-sans)"
        }}
      >
        Start building smarter workflows and dashboards today
      </Typography>

      {/* CTA Button */}
      <Button
        variant="contained"
        sx={{
          backgroundColor: "#000",
          color: "#fff",
          textTransform: "none",
          fontWeight: 500,
          px: buttonPaddingX,
          py: buttonPaddingY,
          borderRadius: "8px",
          fontSize: isBelowXl ? "16px" : "20px",
          "&:hover": {
            backgroundColor: "#222",
          },
        }}
        onClick={ () => setOpen(true)}
      >
        Book a Demo
      </Button>

       <DemoModal open={open} onClose={onClose} />

    </Box>
  );
}
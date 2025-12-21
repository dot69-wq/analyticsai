"use client";

import React from "react";
import { Box, Typography, useTheme, useMediaQuery } from "@mui/material";
import Image from "next/image";

export default function GenAI() {
  const theme = useTheme();
  const isBelowXl = useMediaQuery(theme.breakpoints.down("xl"));

  // Calculate responsive values
const headingFontSize = isBelowXl ? "49px" : "61px"; // 30% reduction
const cardFontSize = isBelowXl ? "16px" : "18px"; // 30% reduction
const buttonFontSize = isBelowXl ? "33.6px" : "42px"; // 30% reduction
const buttonWidth = isBelowXl ? 365 : 340; // 20% reduction
const buttonHeight = isBelowXl ? 210 : 195; // 20% reduction
const semiCircleSize = isBelowXl ? { width: 168, height: 123 } : { width: 210, height: 154 } ; // 30% reduction
const semiCircle2Size = isBelowXl ? { width: 140, height: 105 } : { width: 175, height: 131 } ; // 30% reduction

const isBelowMd = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <Box
      sx={{
        py: 2,
        pb: 5,
        px: 4,
        backgroundColor: "#fff",
        maxWidth: "1300px",
        width: "100%",
        mx: "auto",
      }}
    >
      {/* Heading */}
      <Typography
        variant="h3"
        sx={{
          fontWeight: 700,
          mb: isBelowXl ? 3 : 6,
          mx: "auto",
          fontSize: headingFontSize,
          letterSpacing: "-3%",
          color: "#1B1B1B",
          lineHeight: 1.2,
          fontFamily: "var(--font-plus-jakarta-sans)"
        }}
      >
        Unmatched Expertise in Data <Box /> Engineering
        <Box component="span" sx={{ color: "#00ADED", ml: 2 }}>
          Bi & GenAI
        </Box>
      </Typography>

      {/* Main Content */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          justifyContent: "space-between",
          gap: 3,
          position: "relative",
        }}
      >
        {/* Screenshot / Demo Image */}
        <Box sx={{ width: { xs: "100%", md: isBelowXl ? '78%' : "72%" }, position: "relative" }}>
          <Box
            component="img"
            src="/code.png"
            alt="Analytics Demo"
            sx={{ width: "100%", display: "block" }}
          />

          {/* Get Started Button */}
          <Box
            sx={{
              width: buttonWidth,
              height: buttonHeight,
              borderRadius: "53px",
              bgcolor: "#00ADED",
              fontWeight: 400,
              fontSize: buttonFontSize,
              position: "absolute",
              bottom: 0,
              left: 0,
              p: 2,
              overflow: "hidden",
              display: isBelowMd ? "none" : "block"
            }}
          >
            <Box sx={{ float: "right" }}>
              <svg
                width={isBelowXl ? 82 : 102}
                height={isBelowXl ? 82 : 102}
                viewBox="0 0 102 102"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M30 72L70 32"
                  stroke="white"
                  strokeWidth="6"
                  strokeLinecap="square"
                  strokeLinejoin="round"
                />
                <path
                  d="M29.75 29.75L72.25 29.75L72.25 72.25"
                  stroke="white"
                  strokeWidth="6"
                  strokeLinecap="square"
                />
              </svg>
            </Box>

            <Typography
              sx={{
                fontWeight: 400,
                fontSize: buttonFontSize,
                color: "#fff",
                lineHeight: isBelowXl ? "2.5rem" : '3rem',
                position: "absolute",
                bottom: "1.5rem",
                left: "2rem",
                fontFamily: "var(--font-outfit)"
              }}
            >
              Get <Box />
              Started
            </Typography>

            <Image
              src="/semiCircle2.png"
              alt="Semi Circle Decoration"
              width={semiCircleSize.width}
              height={semiCircleSize.height}
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
              }}
            />
          </Box>
        </Box>

        {/* Right Side Content */}
        <Box
          sx={{
            gap: 4,
            position: "relative",
            width: { xs: "100%", md: isBelowXl ? "20%" : "26%" },
            mt: { xs: 2, md: 0 },
          }}
        >
          {/* Text Card */}
          <Box
            sx={{
              backgroundColor: "#015E8F",
              color: "#fff",
              borderRadius: "50px",
              p: isBelowXl ? 4 : 5, // Adjust padding for smaller screens
              textAlign: "left",
              height: "100%",
              minHeight: buttonHeight,
            }}
          >
            <Typography
              sx={{
                fontWeight: 400,
                fontSize: cardFontSize,
                fontFamily: "var(--font-poppins)",
                lineHeight: '2rem', 
              }}
            >
              Build smarter dashboards, automate pipelines, extract powerful
              insights with AI.
            </Typography>
          </Box>

          <Image
            src="/semiCircle.png"
            alt="Semi Circle Decoration"
            width={semiCircle2Size.width}
            height={semiCircle2Size.height}
            style={{
              position: "absolute",
              bottom: 0,
              right: 0,
            }}
          />
        </Box>
      </Box>
    </Box>
  );
}
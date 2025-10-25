"use client";

import React from "react";
import { Box, Typography, Button, Chip, useTheme, useMediaQuery } from "@mui/material";
import Image from "next/image";

const services = [
  "GenAI & ML Strategy",
  "Business Intelligence Architecture",
  "Custom Tool Integrations",
  "Embedded Analytics Solutions",
];

export default function ThreeCardsSection() {
  const theme = useTheme();
  const isBelowXl = useMediaQuery(theme.breakpoints.down("xl"));

  // Calculate responsive values (20% reduction when below xl)
  const headingFontSize = isBelowXl ? "42.2px" : "59px";
  const headingLineHeight = isBelowXl ? "3.6rem" : "4.5rem";
  const subHeadingFontSize = isBelowXl ? "20px" : "30px";
  const bodyFontSize = isBelowXl ? "14px" : "20px";
  const buttonFontSize = isBelowXl ? "14px" : "20px";
  const chipFontSize = isBelowXl ? "14px" : "20px";
  const chipPadding = isBelowXl ? 4 : 4;
  const cardPadding = isBelowXl ? 6 : 6;
  const semiCircle3Width = isBelowXl ? 112 : 140;
  const semiCircle3Height = isBelowXl ? 280 : 350;
  const semiCircle4Width = isBelowXl ? 192 : 240;
  const semiCircle4Height = isBelowXl ? 320 : 400;

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "2fr 1fr" },
        gap: 3,
        px: 4,
        py: 8,
        maxWidth: "1300px",
        width: "100%",
        mx: "auto",
      }}
    >
      {/* Left Side (two stacked cards) */}
      <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
        {/* Card 1 - Heading */}
        <Box
          sx={{
            backgroundColor: "#232323",
            color: "#fff",
            borderRadius: "50px",
            p: cardPadding,
            textAlign: "left",
          }}
        >
          <Typography sx={{
            fontWeight: 600,
            fontSize: headingFontSize,
            lineHeight: headingLineHeight,
            fontFamily: "var(--font-plus-jakarta-sans)"
          }}>
            <Box component="span" sx={{ color: "#00ADED" }}>
              All-in-one
            </Box>{" "}
            tools to query, visualize, automate, and analyze smarter !
          </Typography>
        </Box>

        {/* Card 2 - Service Offerings */}
        <Box
          sx={{
            backgroundColor: "#232323",
            color: "#fff",
            borderRadius: "50px",
            p: cardPadding,
            textAlign: "left",
          }}
        >
          <Typography sx={{
            fontWeight: 700,
            fontSize: subHeadingFontSize,
            mb: 1,
          }}>
            Service Offerings
          </Typography>
          <Typography sx={{
            color: "#c4c4c4",
            fontWeight: 500,
            fontSize: bodyFontSize,
            mb: 3,
            fontFamily: "var(--font-poppins)"
          }}>
            More Than a Product — A Partner in Your AI Journey
          </Typography>

          {/* Chips */}
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 3 }}>
            {services.map((service, i) => (
              <Chip
                key={i}
                label={service}
                sx={{
                  backgroundColor: "#D9D9D92B",
                  color: "#c4c4c4",
                  fontWeight: 300,
                  fontSize: chipFontSize,
                  borderRadius: 0,
                  p: chipPadding
                }}
              />
            ))}
          </Box>

          <Button
            variant="contained"
            size="large"
            sx={{
              backgroundColor: "#00ADED",
              textTransform: "none",
              borderRadius: "16px",
              px: 6,
              py: 2,
              fontWeight: 600,
              color: "#000",
              fontSize: buttonFontSize,
              "&:hover": { backgroundColor: "#0095cc" },
              fontFamily: "var(--font-poppins)"
            }}
          >
            Learn More
          </Button>
        </Box>
      </Box>

      {/* Right Side Card */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          position: "relative",
          overflow: "hidden",
          backgroundColor: "#232323",
          color: "#fff",
          borderRadius: "50px",
          p: isBelowXl ? 6 : 6,
          textAlign: "left",
        }}
      >
        <Typography sx={{
          color: '#c4c4c4',
          fontWeight: 400,
          fontSize: bodyFontSize,
          mb: 3,
          lineHeight: isBelowXl ? "1.8rem" : "2.7rem",
          fontFamily: "var(--font-poppins)"
        }}>
          From AI-powered SQL editing to interactive dashboards and automated
          workflows — Solvio brings together every tool your team needs to
          transform raw data into real insight
        </Typography>

        <Button
          variant="contained"
          size="large"
          sx={{
            backgroundColor: "#00ADED",
            textTransform: "none",
            borderRadius: "16px",
            px: 6,
            py: 2,
            fontWeight: 600,
            color: "#000",
            fontSize: buttonFontSize,
            "&:hover": { backgroundColor: "#0095cc" },
            width: "70%"
          }}
        >
          Learn More
        </Button>

        <Image
          src="/semiCircle3.png"
          alt="Semi Circle Decoration"
          width={semiCircle3Width}
          height={semiCircle3Height}
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
          }}
        />

        <Image
          src="/semiCircle4.png"
          alt="Semi Circle Decoration"
          width={semiCircle4Width}
          height={semiCircle4Height}
          style={{
            position: "absolute",
            bottom: 0,
            right: 0,
          }}
        />
      </Box>
    </Box>
  );
}
"use client";

import React from "react";
import {
  Box,
  Typography,
  Button,
  Chip,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import Image from "next/image";

const services = [
  "GenAI & ML Strategy",
  "Business Intelligence Architecture",
  "Custom Tool Integrations",
  "Embedded Analytics Solutions",
];

export default function ThreeCardsSection() {
  const theme = useTheme();
  const isBelowMd = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "2fr 1fr" },
        gap: { xs: 2, md: 3 },
        px: { xs: 1.5, sm: 2, md: 4 },
        py: { xs: 6, md: 8 },
        maxWidth: "1300px",
        width: "100%",
        mx: "auto",
      }}
    >
      {/* LEFT COLUMN */}
      <Box sx={{ display: "flex", flexDirection: "column", gap: { xs: 2, md: 3 } }}>
        {/* CARD 1 */}
        <Box
          sx={{
            backgroundColor: "#232323",
            color: "#fff",
            borderRadius: { xs: "28px", md: "50px" },
            p: { xs: 3, sm: 4, md: 6 },
          }}
        >
          <Typography
            sx={{
              fontWeight: 600,
              fontSize: { xs: "26px", sm: "34px", md: "42px", xl: "59px" },
              lineHeight: { xs: "1.3", md: "4.5rem" },
              fontFamily: "var(--font-plus-jakarta-sans)",
            }}
          >
            <Box component="span" sx={{ color: "#00ADED" }}>
              All-in-one
            </Box>{" "}
            tools to query, visualize, automate, and analyze smarter !
          </Typography>
        </Box>

        {/* CARD 2 */}
        <Box
          sx={{
            backgroundColor: "#232323",
            color: "#fff",
            borderRadius: { xs: "28px", md: "50px" },
            p: { xs: 3, sm: 4, md: 6 },
          }}
        >
          <Typography
            sx={{
              fontWeight: 700,
              fontSize: { xs: "18px", sm: "22px", md: "30px" },
              mb: 1,
            }}
          >
            Service Offerings
          </Typography>

          <Typography
            sx={{
              color: "#c4c4c4",
              fontWeight: 500,
              fontSize: { xs: "13px", sm: "16px", md: "20px" },
              mb: 3,
              fontFamily: "var(--font-poppins)",
            }}
          >
            More Than a Product — A Partner in Your AI Journey
          </Typography>

          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.2, mb: 3 }}>
            {services.map((service, i) => (
              <Chip
                key={i}
                label={service}
                sx={{
                  backgroundColor: "#D9D9D92B",
                  color: "#c4c4c4",
                  fontWeight: 300,
                  fontSize: { xs: "12px", sm: "14px", md: "20px" },
                  borderRadius: 0,
                  px: 1.5,
                  py: 0.75,
                }}
              />
            ))}
          </Box>

          <Button
            variant="contained"
            sx={{
              backgroundColor: "#00ADED",
              textTransform: "none",
              borderRadius: "16px",
              px: 5,
              py: 1.8,
              fontWeight: 600,
              color: "#000",
              fontSize: { xs: "14px", sm: "16px", md: "20px" },
              width: { xs: "100%", sm: "auto" },
              "&:hover": { backgroundColor: "#0095cc" },
            }}
          >
            Learn More
          </Button>
        </Box>
      </Box>

      {/* RIGHT CARD */}
      <Box
        sx={{
          position: "relative",
          overflow: "hidden",
          backgroundColor: "#232323",
          color: "#fff",
          borderRadius: { xs: "28px", md: "50px" },
          p: { xs: 3, sm: 4, md: 6 },
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <Typography
          sx={{
            color: "#c4c4c4",
            fontWeight: 400,
            fontSize: { xs: "13px", sm: "16px", md: "20px" },
            mb: 3,
            lineHeight: { xs: "1.6rem", md: "2.7rem" },
            fontFamily: "var(--font-poppins)",
          }}
        >
          From AI-powered SQL editing to interactive dashboards and automated
          workflows — Solvio brings together every tool your team needs to
          transform raw data into real insight
        </Typography>

        <Button
          variant="contained"
          sx={{
            backgroundColor: "#00ADED",
            textTransform: "none",
            borderRadius: "16px",
            px: 5,
            py: 1.8,
            fontWeight: 600,
            color: "#000",
            fontSize: { xs: "14px", sm: "16px", md: "20px" },
            width: { xs: "100%", md: "70%" },
            "&:hover": { backgroundColor: "#0095cc" },
          }}
        >
          Learn More
        </Button>

        {/* Decorative Images */}
        <Image
          src="/semiCircle3.png"
          alt="Semi Circle"
          width={isBelowMd ? 90 : 140}
          height={isBelowMd ? 220 : 350}
          style={{ position: "absolute", bottom: 0, left: 0 }}
        />

        <Image
          src="/semiCircle4.png"
          alt="Semi Circle"
          width={isBelowMd ? 150 : 240}
          height={isBelowMd ? 260 : 400}
          style={{ position: "absolute", bottom: 0, right: 0, zIndex: -1 }}
        />
      </Box>
    </Box>
  );
}

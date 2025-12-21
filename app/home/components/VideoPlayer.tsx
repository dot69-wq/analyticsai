"use client";
import { Box, Typography, useMediaQuery, useTheme } from "@mui/material";
import VideoPlayerContent from "./VideoContent";

export default function VideoPlayer() {
  const theme = useTheme();
  const isBelowXl = useMediaQuery(theme.breakpoints.down("xl"));

// Calculate responsive values (30% reduction when below xl)
const headingFontSize = isBelowXl ? "44.8px" : "64px";
const subHeadingFontSize = isBelowXl ? "18.2px" : "26px";


  return (
    <Box sx={{ width: "100%", py: 6, px:1 }}>
      {/* Headings */}
      <Typography
        sx={{
          fontWeight: 700,
          fontSize: headingFontSize,
          lineHeight: 1.2,
          color: "#1B1B1B",
          textAlign: "center",
          fontFamily: "var(--font-plus-jakarta-sans)",
          mb: 1,
        }}
      >
        See
        <Box component="span" color="#00ADED" sx={{ mx: 2 }}>
          Solvio
        </Box>
        in Action
      </Typography>

      <Typography
        sx={{
          mb: 4,
          fontWeight: 400,
          fontSize: subHeadingFontSize,
          color: "#484848",
          lineHeight: 1.4,
          textAlign: "center",
          fontFamily: "var(--font-poppins)"
        }}
      >
        Watch how you can query, visualize, and automate – <br />
        All in one seamless platform
      </Typography>

      {/* Video Player - max width 1300px */}
      <Box
        sx={{
          width: "100%",
          maxWidth: "1300px",
          mx: "auto", // ✅ centers it
          mt: 4,
        }}
      >
        <VideoPlayerContent
          src="/sample.mp4"
          width="100%"
          height="600px" // ✅ responsive height
        />
      </Box>
    </Box>
  );
}

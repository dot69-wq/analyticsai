import { Box, Typography, useMediaQuery, useTheme } from '@mui/material'
import React from 'react'
import MissionVision from './Mission'
import OurStory from './OurStory'
import ValuesSection from './ValueSection'

const About = () => {
  const theme = useTheme();
  const isBelowXl = useMediaQuery(theme.breakpoints.down("xl"));

  // Calculate responsive values (20% reduction when below xl)
  const headingFontSize = isBelowXl ? "56px" : "70px";  // 70px - 20% = 56px
  const subHeadingFontSize = isBelowXl ? "20.8px" : "26px"; // 26px - 20% = 20.8px

  return (
    <Box
      sx={{
        py: 4,
        px: 4,
        textAlign: "center",
        maxWidth: "1300px",
        width: "100%",
        mx: "auto",
      }}
    >
      <Box textAlign="center" mx="auto" px={2}>
        <Typography
          sx={{
            fontSize: headingFontSize,
            fontWeight: 700,
            fontFamily: "var(--font-plus-jakarta-sans)",
            color: "#1B1B1B",
          }}
        >
          About Us
        </Typography>
        <Typography
          sx={{
            fontSize: subHeadingFontSize,
            fontWeight: 400,
            fontFamily: "var(--font-poppins)",
            color: "#484848",
          }}
        >
          Our Mission - Smarter Insights for Everyone
        </Typography>
      </Box>

      <MissionVision />
      <OurStory />
      <ValuesSection />
    </Box>
  )
}

export default About

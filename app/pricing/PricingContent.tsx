import { Box, Typography, useMediaQuery, useTheme } from '@mui/material'
import React from 'react'
import PricingPlans from './PricingPlans';
import FAQSection from './FAQ';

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
          Pricing
        </Typography>
        <Typography
          sx={{
            fontSize: subHeadingFontSize,
            fontWeight: 400,
            fontFamily: "var(--font-poppins)",
            color: "#484848",
          }}
        >
          IStart small and scale with users, <br /> data sources, and AI features.
        </Typography>
      </Box>

      <PricingPlans />

      <FAQSection />

    </Box>
  )
}

export default About

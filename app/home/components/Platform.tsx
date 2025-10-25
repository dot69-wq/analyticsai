import { Box, Typography, useTheme, useMediaQuery } from '@mui/material'
import React from 'react'
import FeatureCarousel from './FeatureCarousel'

const Platform = () => {
    const theme = useTheme();
    const isBelowXl = useMediaQuery(theme.breakpoints.down("xl"));

// Calculate responsive values (30% reduction when below xl)
const headingFontSize = isBelowXl ? "44.8px" : "64px";
const subHeadingFontSize = isBelowXl ? "25.2px" : "36px";
const bodyFontSize = isBelowXl ? "14px" : "20px";
const lineHeight = isBelowXl ? "2.275rem" : "3.25rem";

    return (
        <Box sx={{ mb: 4 }}>
            <Box
                display="flex"
                flexDirection={{ xs: "column", md: "row" }}
                justifyContent="space-between"
                alignItems={{ xs: "flex-start", md: "center" }}
                sx={{ width: "100%", px: 4, py: 6, maxWidth: '1300px' }}
            >

                <Box sx={{ mb: { xs: 3, md: 0 } }}>
                    <Typography
                        sx={{
                            display: "inline",
                            fontWeight: 700,
                            fontSize: headingFontSize,
                            lineHeight: lineHeight,
                            color: '#1B1B1B',
                            fontFamily: "var(--font-plus-jakarta-sans)"
                        }}
                    >
                        Platform
                    </Typography>
                    <Typography
                        sx={{
                            display: "inline",
                            fontWeight: 700,
                            fontSize: headingFontSize,
                            ml: 2,
                            lineHeight: lineHeight,
                            color: "#00ADED",
                            fontFamily: "var(--font-plus-jakarta-sans)"
                        }}
                    >
                        Features
                    </Typography>

                    <Typography
                        sx={{
                            fontWeight: 700,
                            fontSize: subHeadingFontSize,
                            mt: 1,
                            color: '#1B1B1B',
                            fontFamily: "var(--font-plus-jakarta-sans)"
                        }}
                    >
                        Everything You Need to Analyze Smarter
                    </Typography>
                </Box>

                <Box sx={{
                    maxWidth: { xs: "100%", md: "500px" },
                    ml: { xs: 0, md: '3rem' }
                }}>
                    <Typography sx={{
                        fontWeight: 400,
                        fontSize: bodyFontSize,
                        color: '#484848',
                        fontFamily: "var(--font-poppins)"
                    }}
                    >
                        Combine AI-driven queries, visual dashboards, and workflow automation
                        to explore data, uncover insights, and make faster, smarter decisions.
                    </Typography>
                </Box>
            </Box>
            <FeatureCarousel />
        </Box>
    )
}

export default Platform
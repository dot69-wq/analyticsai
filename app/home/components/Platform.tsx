import { Box, Typography, useTheme, useMediaQuery } from '@mui/material'
import React from 'react'
import FeatureCarousel from './FeatureCarousel'

const Platform = () => {
    const theme = useTheme();
    const isBelowXl = useMediaQuery(theme.breakpoints.down("xl"));
    // const isBelowLg = useMediaQuery(theme.breakpoints.down("lg"));
    //const isBelowMd = useMediaQuery(theme.breakpoints.down("md"));
    // const isBelowSm = useMediaQuery(theme.breakpoints.down("sm"));

    // Responsive values with multiple breakpoints
    const headingFontSize = {
        xs: "28px",
        sm: "36px",
        md: "44px",
        lg: "52px",
        xl: "64px",
    };

    const headingFontSizeSmall = {
        xs: "24px",
        sm: "32px",
        md: "40px",
        lg: "48px",
        xl: "44.8px",
    };

    const subHeadingFontSize = {
        xs: "18px",
        sm: "22px",
        md: "28px",
        lg: "32px",
        xl: "36px",
    };

    const subHeadingFontSizeSmall = {
        xs: "16px",
        sm: "20px",
        md: "24px",
        lg: "28px",
        xl: "25.2px",
    };

    const bodyFontSize = {
        xs: "12px",
        sm: "14px",
        md: "16px",
        lg: "18px",
        xl: "20px",
    };

    const bodyFontSizeSmall = {
        xs: "11px",
        sm: "13px",
        md: "14px",
        lg: "16px",
        xl: "14px",
    };

    const lineHeight = {
        xs: 1.2,
        sm: 1.3,
        md: 1.4,
        lg: 1.5,
        xl: 1.6,
    };

    const lineHeightSmall = {
        xs: 1.1,
        sm: 1.2,
        md: 1.3,
        lg: 1.4,
        xl: 1.5,
    };

    // Get current responsive values
    const currentHeadingFontSize = isBelowXl ? headingFontSizeSmall : headingFontSize;
    const currentSubHeadingFontSize = isBelowXl ? subHeadingFontSizeSmall : subHeadingFontSize;
    const currentBodyFontSize = isBelowXl ? bodyFontSizeSmall : bodyFontSize;
    const currentLineHeight = isBelowXl ? lineHeightSmall : lineHeight;

    const isBelowMd = useMediaQuery(theme.breakpoints.down("md"));

    return (
        <Box sx={{ 
            mb: { xs: 2, sm: 3, md: 4 },
            py: { xs: 3, sm: 4, md: 5, lg: 6 },
            px: { xs: 2, sm: 3, md: 4 },
            display: isBelowMd ? "none" : "block"
        }}>
            <Box 
                maxWidth="xl" 
                sx={{ 
                    px: { xs: 2, sm: 3, md: 4 },
                    maxWidth: '1300px !important'
                }}
            >
                <Box
                    display="flex"
                    flexDirection={{ xs: "column", lg: "row" }}
                    justifyContent="space-between"
                    alignItems={{ xs: "flex-start", lg: "center" }}
                    sx={{ 
                        width: "100%",
                        mb: { xs: 3, sm: 4, md: 5 }
                    }}
                >

                    {/* Left Column - Headings */}
                    <Box sx={{ 
                        mb: { xs: 3, md: 4, lg: 0 },
                        width: { xs: "100%", lg: "50%" },
                        pr: { lg: 4 }
                    }}>
                        <Typography
                            sx={{
                                display: "block",
                                fontWeight: 700,
                                fontSize: currentHeadingFontSize,
                                lineHeight: currentLineHeight,
                                color: '#1B1B1B',
                                fontFamily: "var(--font-plus-jakarta-sans)",
                                mb: { xs: 0.5, sm: 1 }
                            }}
                        >
                            Platform
                            <Box
                                component="span"
                                sx={{
                                    ml: { xs: 1, sm: 2 },
                                    color: "#00ADED",
                                    display: "inline-block",
                                }}
                            >
                                Features
                            </Box>
                        </Typography>

                        <Typography
                            sx={{
                                fontWeight: 700,
                                fontSize: currentSubHeadingFontSize,
                                mt: { xs: 1, sm: 1.5, md: 2 },
                                color: '#1B1B1B',
                                fontFamily: "var(--font-plus-jakarta-sans)",
                                lineHeight: { xs: 1.2, sm: 1.3, md: 1.4 }
                            }}
                        >
                            Everything You Need to Analyze Smarter
                        </Typography>
                    </Box>

                    {/* Right Column - Description */}
                    <Box sx={{
                        width: { xs: "100%", lg: "50%" },
                        maxWidth: { xs: "100%", lg: "500px" },
                        ml: { xs: 0, lg: '3rem' }
                    }}>
                        <Typography sx={{
                            fontWeight: 400,
                            fontSize: currentBodyFontSize,
                            color: '#484848',
                            fontFamily: "var(--font-poppins)",
                            lineHeight: { xs: 1.5, sm: 1.6, md: 1.7 }
                        }}
                        >
                            Combine AI-driven queries, visual dashboards, and workflow automation
                            to explore data, uncover insights, and make faster, smarter decisions.
                        </Typography>
                    </Box>
                </Box>

                {/* Carousel Section */}
                <Box sx={{ mt: { xs: 2, sm: 3, md: 4 } }}>
                    <FeatureCarousel />
                </Box>
            </Box>
        </Box>
    )
}

export default Platform
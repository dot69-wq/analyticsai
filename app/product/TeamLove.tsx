// components/WhyTeamsLoveIt.tsx
"use client";

import { Box, Grid, Typography, Card, CardContent, useTheme, useMediaQuery } from "@mui/material";

const features = [
  {
    icon: (isBelowXl: boolean) => (
      <svg 
        width={isBelowXl ? 82.4 : 103} 
        height={isBelowXl ? 82.4 : 103} 
        viewBox="0 0 103 103" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="103" height="103" rx="11" fill="white" fillOpacity="0.08" />
        <path fillRule="evenodd" clipRule="evenodd" d="M77.2 22.75C79.438 22.75 81.25 24.562 81.25 26.8V77.2C81.25 77.7319 81.1452 78.2585 80.9417 78.7499C80.7382 79.2412 80.4399 79.6877 80.0638 80.0638C79.6877 80.4399 79.2412 80.7382 78.7499 80.9417C78.2585 81.1452 77.7319 81.25 77.2 81.25H26.8C26.2681 81.25 25.7415 81.1452 25.2501 80.9417C24.7588 80.7382 24.3123 80.4399 23.9362 80.0638C23.5601 79.6877 23.2618 79.2412 23.0583 78.7499C22.8548 78.2585 22.75 77.7319 22.75 77.2V26.8C22.75 24.562 24.562 22.75 26.8 22.75H77.2ZM52.09 50.41L41.59 39.91C41.1635 39.5126 40.5993 39.2962 40.0164 39.3065C39.4335 39.3168 38.8774 39.5529 38.4651 39.9651C38.0529 40.3774 37.8168 40.9335 37.8065 41.5164C37.7962 42.0993 38.0126 42.6635 38.41 43.09L47.32 52L38.41 60.91C38.1889 61.116 38.0116 61.3644 37.8887 61.6404C37.7657 61.9164 37.6996 62.2143 37.6942 62.5164C37.6889 62.8185 37.7445 63.1186 37.8576 63.3988C37.9708 63.679 38.1392 63.9335 38.3529 64.1471C38.5665 64.3608 38.821 64.5292 39.1012 64.6424C39.3814 64.7555 39.6815 64.8111 39.9836 64.8058C40.2857 64.8004 40.5836 64.7343 40.8596 64.6113C41.1356 64.4884 41.384 64.3111 41.59 64.09L52.09 53.59C52.5114 53.1681 52.748 52.5963 52.748 52C52.748 51.4037 52.5114 50.8319 52.09 50.41ZM59.59 39.91L70.09 50.41C70.5114 50.8319 70.748 51.4037 70.748 52C70.748 52.5963 70.5114 53.1681 70.09 53.59L59.59 64.09C59.384 64.3111 59.1356 64.4884 58.8596 64.6113C58.5836 64.7343 58.2857 64.8004 57.9836 64.8058C57.6815 64.8111 57.3814 64.7555 57.1012 64.6424C56.821 64.5292 56.5665 64.3608 56.3529 64.1471C56.1392 63.9335 55.9708 63.679 55.8576 63.3988C55.7445 63.1186 55.6889 62.8185 55.6942 62.5164C55.6996 62.2143 55.7657 61.9164 55.8887 61.6404C56.0116 61.3644 56.1889 61.116 56.41 60.91L65.32 52L56.41 43.09C56.0126 42.6635 55.7962 42.0993 55.8065 41.5164C55.8168 40.9335 56.0529 40.3774 56.4651 39.9651C56.8774 39.5529 57.4335 39.3168 58.0164 39.3065C58.5993 39.2962 59.1635 39.5126 59.59 39.91Z" fill="#00ADED" />
      </svg>
    ),
    title: "Fast onboarding",
    description:
      "No steep learning curve, easy for both analysts and business users.",
  },
  {
    icon: (isBelowXl: boolean) => (
      <svg 
        width={isBelowXl ? 82.4 : 103} 
        height={isBelowXl ? 82.4 : 103} 
        viewBox="0 0 103 103" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="103" height="103" rx="11" fill="white" fillOpacity="0.08" />
        <path d="M78.2387 68.2859L53.6174 81.9244C52.1636 82.6416 51.8368 82.6416 50.383 81.9244L25.7645 68.2859C22.5411 66.5025 25.2245 61.6813 28.4506 63.4674L52.0002 76.5078L75.5525 63.4647C78.7759 61.6785 81.4593 66.4998 78.2387 68.2831V68.2859ZM78.2387 54.4398L53.6174 68.0782C52.1636 68.7954 51.8368 68.7954 50.383 68.0782L25.7645 54.4398C22.5411 52.6564 25.2245 47.8351 28.4506 49.6213L52.0002 62.6616L75.5525 49.6185C78.7759 47.8324 81.4593 52.6564 78.2387 54.4398ZM25.734 40.6185C25.3016 40.3793 24.941 40.0288 24.6898 39.6032C24.4385 39.1777 24.3057 38.6926 24.3052 38.1985C24.3046 37.7043 24.4363 37.2189 24.6866 36.7928C24.9369 36.3667 25.2966 36.0153 25.7285 35.7751L50.6516 21.8874C51.0639 21.6575 51.5281 21.5369 52.0002 21.5369C52.4723 21.5369 52.9365 21.6575 53.3488 21.8874L78.2719 35.7751C78.7036 36.0156 79.0632 36.3672 79.3132 36.7934C79.5633 37.2197 79.6947 37.7051 79.6938 38.1993C79.693 38.6935 79.5599 39.1784 79.3084 39.6038C79.0569 40.0292 78.6961 40.3796 78.2636 40.6185L53.3211 54.4231C52.9102 54.6511 52.448 54.7706 51.978 54.7706C51.5081 54.7706 51.0459 54.6511 50.635 54.4231L25.734 40.6185Z" fill="#00ADED" />
      </svg>
    ),
    title: "All–in–one platform",
    description:
      "Replace the patchwork of BI tools, SQL editors, and workflow schedulers.",
  },
  {
    icon: (isBelowXl: boolean) => (
      <svg 
        width={isBelowXl ? 82.4 : 103} 
        height={isBelowXl ? 82.4 : 103} 
        viewBox="0 0 103 103" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="103" height="103" rx="11" fill="white" fillOpacity="0.08" />
        <g clipPath="url(#clip0_883_765)">
          <path d="M25.75 22C24.7554 22 23.8016 22.3951 23.0983 23.0983C22.3951 23.8016 22 24.7554 22 25.75V78.25C22 79.2446 22.3951 80.1984 23.0983 80.9016C23.8016 81.6049 24.7554 82 25.75 82H78.25C79.2446 82 80.1984 81.6049 80.9016 80.9016C81.6049 80.1984 82 79.2446 82 78.25V25.75C82 24.7554 81.6049 23.8016 80.9016 23.0983C80.1984 22.3951 79.2446 22 78.25 22H25.75ZM69.3813 40.75C70.1313 40.75 70.7425 41.3612 70.7425 42.115V52.4575C70.7412 52.7263 70.6606 52.9887 70.5107 53.2118C70.3609 53.435 70.1485 53.6089 69.9002 53.7119C69.6519 53.8148 69.3787 53.8421 69.115 53.7904C68.8512 53.7387 68.6086 53.6103 68.4175 53.4212L64.5737 49.5775L55.1987 58.9525C54.8471 59.304 54.3703 59.5015 53.8731 59.5015C53.3759 59.5015 52.8991 59.304 52.5475 58.9525L46.375 52.7762L36.4525 62.7025C36.1009 63.0546 35.6239 63.2526 35.1263 63.2529C34.6288 63.2533 34.1515 63.056 33.7994 62.7044C33.4473 62.3528 33.2493 61.8758 33.249 61.3782C33.2486 60.8806 33.4459 60.4033 33.7975 60.0513L45.0475 48.8012C45.2217 48.6266 45.4286 48.4881 45.6564 48.3936C45.8842 48.2991 46.1284 48.2504 46.375 48.2504C46.6216 48.2504 46.8658 48.2991 47.0936 48.3936C47.3214 48.4881 47.5283 48.6266 47.7025 48.8012L53.875 54.97L61.9225 46.9225L58.0713 43.075C57.8822 42.8839 57.7538 42.6413 57.7021 42.3775C57.6504 42.1138 57.6777 41.8406 57.7806 41.5923C57.8836 41.344 58.0575 41.1316 58.2807 40.9818C58.5038 40.8319 58.7662 40.7513 59.035 40.75H69.3813Z" fill="#00ADED" />
        </g>
        <defs>
          <clipPath id="clip0_883_765">
            <rect width="60" height="60" fill="white" transform="translate(22 22)" />
          </clipPath>
        </defs>
      </svg>
    ),
    title: "Future–ready",
    description:
      "Solvio scales effortlessly with your growing data, adapts to expanding teams.",
  },
];

export default function WhyTeamsLoveIt() {
  const theme = useTheme();
  const isBelowXl = useMediaQuery(theme.breakpoints.down("xl"));
  
  // Calculate responsive values (20% reduction when below xl)
  const headingFontSize = isBelowXl ? "51.2px" : "64px";
  const titleFontSize = isBelowXl ? "28px" : "35.03px";
  const descriptionFontSize = isBelowXl ? "20px" : "25.03px";
  const paddingY = isBelowXl ? 9.6 : 12;

  return (
    <Box
      sx={{
        bgcolor: '#1B1B1B',
        color: "#fff",
        py: paddingY,
        px: { xs: 2, md: 8 },
        textAlign: "center",
      }}
    >
      <Typography sx={{
        fontWeight: 700,
        fontSize: headingFontSize,
        color: "#fff",
        fontFamily: "var(--font-plus-jakarta-sans)",
        lineHeight: 1.2,
      }}>
        Why Teams Love It
      </Typography>

      <Grid container spacing={4} justifyContent="center" sx={{ mt: 4 }}>
        {features.map((feature, index) => (
          <Grid item xs={12} md={4} key={index}>
            <Card
              sx={{
                bgcolor: "transparent",
                color: "white",
                textAlign: "center",
                height: "100%",
                boxShadow: "none",
              }}
            >
              <CardContent sx={{ 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'flex-start',
                px: isBelowXl ? 2 : 3,
              }}>
                <Box>
                  {feature.icon(isBelowXl)}
                </Box>
                <Typography sx={{
                  fontWeight: 600,
                  fontSize: titleFontSize,
                  my: isBelowXl ? 1.6 : 2,
                  fontFamily: "var(--font-poppins)",
                  lineHeight: 1.3,
                }}>
                  {feature.title}
                </Typography>
                <Typography sx={{
                  fontWeight: 400,
                  fontSize: descriptionFontSize,
                  textAlign: 'left',
                  fontFamily: "var(--font-poppins)",
                  lineHeight: 1.4,
                }}>
                  {feature.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
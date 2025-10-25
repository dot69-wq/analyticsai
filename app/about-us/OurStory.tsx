"use client";

import {
  Box,
  Grid,
  Typography,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  useTheme,
  useMediaQuery,
} from "@mui/material";

export default function OurStory() {
  const theme = useTheme();
  const isBelowXl = useMediaQuery(theme.breakpoints.down("xl"));

  // Font sizes with 20% reduction
  const headingFontSize = isBelowXl ? "38.4px" : "48px"; // 48 → 38.4
  const paragraphFontSize = isBelowXl ? "20.8px" : "26px"; // 26 → 20.8
  const listFontSize = isBelowXl ? "15.46px" : "19.32px"; // 19.32 → 15.46

  return (
    <Box
      sx={{
        backgroundColor: "#0077A2", // blue background
        borderRadius: "40px",
        p: { xs: 3, md: 6 },
        width: "100%",
        mx: "auto",
        color: "white",
      }}
    >
      <Grid container spacing={4}>
        {/* Our Story */}
        <Grid item xs={12} md={6}>
          <Typography
            sx={{
              fontWeight: 700,
              fontSize: headingFontSize,
              fontFamily: "var(--font-plus-jakarta-sans)",
              textAlign: "left",
              mb: 2,
            }}
          >
            Our Story
          </Typography>
          <Typography
            sx={{
              fontFamily: "var(--font-poppins)",
              fontWeight: 400,
              fontSize: paragraphFontSize,
              textAlign: "left",
            }}
          >
            Solvio started with a simple idea. Analytics should be fast, simple,
            and friendly. Our founders built Solvio after years of working with
            complex BI tools. Today we focus on speed, clarity, and great user
            experience.
          </Typography>
        </Grid>

        {/* Divider line (only on desktop) */}
        <Divider
          orientation="vertical"
          variant="middle"
          flexItem
          sx={{ bgcolor: "#fff", opacity: 0.25, mt: 6 }}
        />

        {/* What We Do */}
        <Grid item xs={12} md={5}>
          <Typography
            sx={{
              fontWeight: 700,
              fontSize: headingFontSize,
              fontFamily: "var(--font-plus-jakarta-sans)",
              textAlign: "left",
              mb: 2,
            }}
          >
            What We Do
          </Typography>
          <List sx={{ p: 0 }}>
            {[
              "Connect data from Snowflake, Postgres, MySQL, and files",
              "Model metrics with a clean semantic layer",
              "Build charts and dashboards with drag and drop",
              "Share insights with schedules, alerts, and embeds",
            ].map((text, index) => (
              <ListItem
                key={index}
                sx={{
                  p: 0,
                  mb: 1.5,
                  display: "flex",
                  alignItems: "flex-start",
                }}
              >
                <ListItemIcon sx={{ minWidth: 32, mt: 0.9 }}>
                  <svg
                    width="22"
                    height="23"
                    viewBox="0 0 22 23"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle
                      cx="10.7309"
                      cy="11.4085"
                      r="9.83662"
                      fill="url(#paint0_linear_883_930)"
                      stroke="white"
                      strokeWidth="1.78848"
                    />
                    <defs>
                      <linearGradient
                        id="paint0_linear_883_930"
                        x1="-5.88795"
                        y1="28.0028"
                        x2="18.5596"
                        y2="7.26132"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stopColor="#005E8F" />
                        <stop offset="0.64" stopColor="#08A699" />
                        <stop offset="1" stopColor="#5FBE78" />
                      </linearGradient>
                    </defs>
                  </svg>
                </ListItemIcon>

                <ListItemText
                  primary={text}
                  primaryTypographyProps={{
                    fontFamily: "var(--font-poppins)",
                    fontWeight: 400,
                    fontSize: listFontSize,
                    textAlign: "left",
                  }}
                />
              </ListItem>
            ))}
          </List>
        </Grid>
      </Grid>
    </Box>
  );
}

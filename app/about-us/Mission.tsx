"use client";

import { Box, Card, CardContent, Typography, Grid, useMediaQuery, useTheme } from "@mui/material";
import Image from "next/image";

export default function MissionVision() {
  const theme = useTheme();
  const isBelowXl = useMediaQuery(theme.breakpoints.down("xl"));

  // Font sizes with 20% reduction
  const titleFontSize = isBelowXl ? "28px" : "35px";   // 35 - 20% = 28
  const textFontSize = isBelowXl ? "16.8px" : "21px";  // 21 - 20% = 16.8

  return (
    <Box sx={{ width: "100%", mx: "auto", mt: 7, mb: 6 }}>
      <Grid container spacing={3}>
        {/* Mission Card */}
        <Grid item xs={12} md={6}>
          <Card
            sx={{
              borderRadius: 5,
              border: "1px solid #005E8F59",
              height: "100%",
              "--Paper-shadow": "none !important",
              "--Paper-overlay": "none !important",
              p: 2,
              position: "relative",
              bgcolor:'transparent'
            }}
          >
            <CardContent>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: "bold",
                  color: "#005E8F",
                  mb: 1,
                  textAlign: "left",
                  fontFamily: "var(--font-plus-jakarta-sans)",
                  fontSize: titleFontSize,
                }}
              >
                Mission
              </Typography>
              <Typography
                sx={{
                  textAlign: "left",
                  fontSize: textFontSize,
                  fontWeight: 400,
                  fontFamily: "var(--font-poppins)",
                  color: "#000",
                }}
              >
                To make data analysis simple and accessible for every team.
              </Typography>
            </CardContent>
            <Image
              src="/semiCircle12.png"
              alt="Decoration"
              width={85}
              height={85}
              style={{
                position: "absolute",
                bottom: 0,
                right: 0,
              }}
            />
          </Card>
        </Grid>

        {/* Vision Card */}
        <Grid item xs={12} md={6}>
          <Card
            sx={{
              borderRadius: 5,
              height: "100%",
              border: "1px solid #005E8F59",
              "--Paper-shadow": "none !important",
              "--Paper-overlay": "none !important",
              p: 2,
              position: "relative",
              bgcolor:'transparent'
            }}
          >
            <CardContent>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: "bold",
                  color: "#005E8F",
                  mb: 1,
                  textAlign: "left",
                  fontFamily: "var(--font-plus-jakarta-sans)",
                  fontSize: titleFontSize,
                }}
              >
                Vision
              </Typography>
              <Typography
                sx={{
                  textAlign: "left",
                  fontSize: textFontSize,
                  fontWeight: 400,
                  fontFamily: "var(--font-poppins)",
                  color: "#000",
                }}
              >
                A world where anyone can ask questions of their data and get clear answers in minutes.
              </Typography>
            </CardContent>
            <Image
              src="/semiCircle12.png"
              alt="Decoration"
              width={85}
              height={85}
              style={{
                position: "absolute",
                bottom: 0,
                right: 0,
              }}
            />
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}

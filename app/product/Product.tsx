"use client";

import {
  Box,
  CardContent,
  List,
  Typography,
} from "@mui/material";
import React from "react";
import Image from "next/image";

const highlights = [
  "AI-assisted SQL Editor",
  "Smart Chart Builder",
  "Dashboards that scale",
  "Collaboration built-in",
  "AI Insights",
];

const About = () => {
  return (
    <Box
      sx={{
        py: { xs: 4, md: 6 },
        px: { xs: 2, sm: 3, md: 4 },
        textAlign: "center",
        maxWidth: "1300px",
        width: "100%",
        mx: "auto",
      }}
    >
      {/* Heading */}
      <Box textAlign="center" mx="auto" maxWidth="900px">
        <Typography
          sx={{
            fontSize: {
              xs: "36px",
              sm: "44px",
              md: "56px",
              xl: "70px",
            },
            fontWeight: 700,
            fontFamily: "var(--font-plus-jakarta-sans)",
            color: "#1B1B1B",
            lineHeight: 1.2,
          }}
        >
          What is Solvio?
        </Typography>

        <Typography
          sx={{
            fontSize: {
              xs: "16px",
              sm: "18px",
              md: "20.8px",
              xl: "26px",
            },
            fontWeight: 400,
            fontFamily: "var(--font-poppins)",
            color: "#484848",
            mt: 2,
            lineHeight: 1.5,
          }}
        >
          Solvio is an AI-powered analytics platform that unifies data integration,
          modeling, visualization, and collaboration into one intuitive workspace.
          It’s designed for teams who want to move faster with data — without
          switching between multiple tools.
        </Typography>
      </Box>

      {/* Highlight Section */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", lg: "row" },
          bgcolor: "#0082B2",
          color: "white",
          borderRadius: "40px",
          px: { xs: 3, md: 5, xl: 6 },
          py: { xs: 5, md: 8, xl: 10 },
          alignItems: "center",
          justifyContent: "space-between",
          mt: 5,
          position: "relative",
          gap: { xs: 4, lg: 6 },
        }}
      >
        {/* Left Content */}
        <Box sx={{ flex: 1 }}>
          <CardContent sx={{ p: 0 }}>
            <Typography
              sx={{
                fontWeight: 700,
                fontSize: {
                  xs: "32px",
                  sm: "40px",
                  md: "48px",
                  xl: "64px",
                },
                textAlign: "left",
                lineHeight: 1.2,
                fontFamily: "var(--font-plus-jakarta-sans)",
              }}
              mb={{ xs: 3, md: 5 }}
            >
              Product <br /> Highlights
            </Typography>

            <List sx={{ p: 0 }}>
              {highlights.map((item, i) => (
                <Box
                  key={i}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                    mb: { xs: 2, md: 3 },
                  }}
                >
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 35 35"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle
                      cx="17.5"
                      cy="17.5"
                      r="15"
                      fill="url(#paint0)"
                      stroke="white"
                      strokeWidth="2"
                    />
                    <defs>
                      <linearGradient
                        id="paint0"
                        x1="-9"
                        y1="44"
                        x2="30"
                        y2="11"
                      >
                        <stop stopColor="#005E8F" />
                        <stop offset="0.64" stopColor="#08A699" />
                        <stop offset="1" stopColor="#5FBE78" />
                      </linearGradient>
                    </defs>
                  </svg>

                  <Typography
                    sx={{
                      fontWeight: 400,
                      fontSize: {
                        xs: "16px",
                        sm: "18px",
                        md: "22px",
                        xl: "31px",
                      },
                      fontFamily: "var(--font-poppins)",
                    }}
                  >
                    {item}
                  </Typography>
                </Box>
              ))}
            </List>
          </CardContent>
        </Box>

        {/* Right Images */}
        <Box sx={{ position: "relative", width: "100%", maxWidth: 620 }}>
          {/* Main Image */}
          <Box
            sx={{
              width: "100%",
              borderRadius: "12px",
              bgcolor: "#fff",
              p: 1.5,
              position: "relative",
              zIndex: 2,
            }}
          >
            <Image
              src="/SQL_Code_Editor.png"
              alt="Product Preview"
              width={600}
              height={380}
              style={{ width: "100%", height: "auto", borderRadius: "12px" }}
            />
          </Box>

          {/* Small Images */}
          <Box
            sx={{
              display: "flex",
              gap: 2,
              mt: 2,
              flexWrap: { xs: "wrap", sm: "nowrap" },
            }}
          >
            <Box
              sx={{
                width: "45%",
                borderRadius: "10px",
                bgcolor: "#fff",
                p: 1,
                zIndex: 2,
              }}
            >
              <Image
                src="/dash.png"
                alt="Dashboard Preview"
                width={260}
                height={150}
                style={{ width: "100%", height: "auto", borderRadius: "10px" }}
              />
            </Box>

            <Box
              sx={{
                width: "55%",
                borderRadius: "10px",
                bgcolor: "#fff",
                p: 1,
                zIndex: 2,
                mt: { xs: 0, sm: "-90px" },
              }}
            >
              <Image
                src="/share.png"
                alt="Share Preview"
                width={300}
                height={280}
                style={{ width: "100%", height: "auto", borderRadius: "10px" }}
              />
            </Box>
          </Box>
        </Box>

        {/* Decorations */}
        <Image
          src="/semiCircle10.png"
          alt="Decoration"
          width={80}
          height={175}
          style={{
            position: "absolute",
            right: 0,
            top: "2rem",
            zIndex: 0,
          }}
        />

        <Image
          src="/semiCircle11.png"
          alt="Decoration"
          width={340}
          height={160}
          style={{
            position: "absolute",
            right: "15%",
            bottom: 0,
          }}
        />
      </Box>
    </Box>
  );
};

export default About;

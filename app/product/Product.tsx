import { Box, CardContent, List, Typography, useTheme, useMediaQuery } from '@mui/material'
import React from 'react'
import Image from "next/image";

const highlights = [
  "AI-assisted SQL Editor",
  "Smart Chart Builder",
  "Dashboards that scale",
  "Collaboration built-in",
  "AI Insights",
];

const About = () => {
  const theme = useTheme();
  const isBelowXl = useMediaQuery(theme.breakpoints.down("xl"));
  
  // Calculate responsive values (20% reduction when below xl)
  const headingFontSize = isBelowXl ? "56px" : "70px";
  const subHeadingFontSize = isBelowXl ? "20.8px" : "26px";
  const productHeadingFontSize = isBelowXl ? "51.2px" : "64px";
  const productHeadingLineHeight = isBelowXl ? "3.4rem" : "4.25rem";
  const highlightFontSize = isBelowXl ? "24.8px" : "31px";
  const iconSize = isBelowXl ? 28 : 35;
  const imageWidth = isBelowXl ? 612 : 612;
  const imageHeight = isBelowXl ? 392 : 392;
  const smallImageWidth1 = isBelowXl ? 259 : 259;
  const smallImageHeight1 = isBelowXl ? 145 : 145;
  const smallImageWidth2 = isBelowXl ? 290 : 290;
  const smallImageHeight2 = isBelowXl ? 270 : 278;
  const semiCircle10Height = isBelowXl ? 140 : 175;
  const semiCircle10Width = isBelowXl ? 64 : 80;
  const semiCircle11Width = isBelowXl ? 272 : 340;
  const semiCircle11Height = isBelowXl ? 128 : 160;

  return (
    <Box sx={{
      py: 4, px: 4, textAlign: "center", maxWidth: "1300px",
      width: "100%",
      mx: "auto",
    }}>

      <Box textAlign="center" mx="auto" px={2}>
        <Typography sx={{
          fontSize: headingFontSize, 
          fontWeight: 700,
          fontFamily: "var(--font-plus-jakarta-sans)",
          color: "#1B1B1B",
          lineHeight: 1.2,
        }}>
          What is Solvio?
        </Typography>
        <Typography sx={{
          fontSize: subHeadingFontSize, 
          fontWeight: 400,
          fontFamily: "var(--font-poppins)",
          color: "#484848",
          mt: 2,
          lineHeight: 1.4,
        }}>
          Solvio is an AI-powered analytics platform that unifies data integration, modeling,
          visualization, and collaboration into one intuitive workspace. Its designed for teams
          who want to move faster with data — without switching between multiple tools.
        </Typography>
      </Box>

      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          bgcolor: "#0082B2",
          color: "white",
          borderRadius: '40px',
          px: isBelowXl ? 4.8 : 6,
          py: isBelowXl ? 8 : 10,
          alignItems: "center",
          justifyContent: "space-between",
          mt: 5,
          position: 'relative'
        }}
      >
        {/* Left Section */}
        <Box sx={{ flex: 1 }}>
          <CardContent>
            <Typography sx={{
              fontWeight: 'bold',
              fontSize: productHeadingFontSize,
              textAlign: 'left',
              lineHeight: productHeadingLineHeight,
              fontFamily: "var(--font-plus-jakarta-sans)",
            }} mb={isBelowXl ? 4.8 : 6}>
              Product <br /> Highlights
            </Typography>
            <List>
              {highlights.map((item, i) => (

                <Box key={i} sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.5,
                  mb: isBelowXl ? 2.4 : 3
                }} >
                  <svg 
                    width={iconSize} 
                    height={iconSize} 
                    viewBox="0 0 35 35" 
                    fill="none" 
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle cx="17.2412" cy="17.7588" r="15.8044" fill="url(#paint0_linear_883_721)" stroke="white" strokeWidth="2.87354" />
                    <defs>
                      <linearGradient id="paint0_linear_883_721" x1="-9.46014" y1="44.4208" x2="29.8195" y2="11.0955" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#005E8F" />
                        <stop offset="0.64" stopColor="#08A699" />
                        <stop offset="1" stopColor="#5FBE78" />
                      </linearGradient>
                    </defs>
                  </svg>

                  <Typography sx={{
                    fontWeight: 400,
                    fontSize: highlightFontSize,
                    fontFamily: "var(--font-poppins)",
                  }} >
                    {item}
                  </Typography>

                </Box>

              ))}
            </List>
          </CardContent>
        </Box>

        {/* Right Section (Image Preview) */}
        <Box>
          <Box sx={{
            width: imageWidth,
            height: imageHeight,
            borderRadius: '10px',
            bgcolor: '#fff',
            p: 1.5,
            position: 'relative',
            zIndex: 2
          }}>
            <Image
              src="/SQL_Code_Editor.png"
              alt="Product Preview"
              width={imageWidth * 0.955} // Maintains proportion
              height={imageHeight * 0.939} // Maintains proportion
              style={{ borderRadius: "12px" }}
            />
          </Box>

          <Box sx={{ display: 'flex', gap: "1rem" }}>
            <Box sx={{
              width: smallImageWidth1,
              height: smallImageHeight1,
              borderRadius: "10px",
              bgcolor: '#fff',
              p: 1,
              mt: 2,
              position: 'relative',
              zIndex: 2
            }}>
              <Image
                src="/dash.png"
                alt="Product Preview"
                width={smallImageWidth1 * 0.926} // Maintains proportion
                height={smallImageHeight1 * 0.883} // Maintains proportion
                style={{ borderRadius: "12px" }}
              />
            </Box>

            <Box sx={{
              width: smallImageWidth2,
              height: smallImageHeight2,
              borderRadius: "10px",
              bgcolor: '#fff',
              p: 1,
              position: 'relative',
              zIndex: 2,
              mt: isBelowXl ? "-6.9rem" : "-7.4rem"
            }}>
              <Image
                src="/share.png"
                alt="Product Preview"
                width={smallImageWidth2 * 0.945} // Maintains proportion
                height={smallImageHeight2 * 0.942} // Maintains proportion
                style={{ borderRadius: "12px" }}
              />
            </Box>
          </Box>

        </Box>

        <Image
          src="/semiCircle10.png"
          alt="Semi Circle Decoration"
          height={semiCircle10Height}
          width={semiCircle10Width}
          style={{
            position: "absolute",
            right: 0,
            top: isBelowXl ? '1.6rem' : '2rem',
            zIndex: 0
          }}
        />

        <Image
          src="/semiCircle11.png"
          alt="Semi Circle Decoration"
          width={semiCircle11Width}
          height={semiCircle11Height}
          style={{
            position: "absolute",
            right: isBelowXl ? '12%' : '15%',
            bottom: 0,
          }}
        />

      </Box>

    </Box>
  )
}

export default About
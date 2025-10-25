"use client";

import theme from "@/theme";
import { Box, Grid, Typography, Card, CardContent, List, Link } from "@mui/material";
import Image from "next/image";
import NextLink from "next/link";

const services = [
  {
    title: "Data Engineering & Business Intelligence",
    items: [
      "Scalable data pipelines",
      "Cloud data warehousing",
      "Real-time & scheduled refreshes",
    ],
    color: "#015E8F",
  },
  {
    title: "GenAI & Machine Learning",
    items: [
      "GPT-powered SQL and insights",
      "Forecasting & anomaly detection",
      "Natural language query interface",
    ],
    color: "#1B1B1B",
  },
  {
    title: "Custom Tool Development",
    items: ["Embedded analytics", "API integrations & SDKs", "Plugin development"],
    color: "#015E8F",
  },
  {
    title: "Workflow Orchestration",
    items: [
      "Automate SQL, Python, DBT tasks",
      "Retry, logging & monitoring",
      "CI/CD pipelines for analytics",
    ],
    color: "#1B1B1B",
  },
  {
    title: "Data Visualization & Dashboards",
    items: [
      "Custom dashboards chart types",
      "Drill-downs, filters, and KPIs",
      "Responsive layouts and theming",
    ],
    color: "#015E8F",
  },
  {
    title: "Security & Governance",
    items: [
      "Role-based access control",
      "Row-level security policies",
      "Audit logging & compliance",
    ],
    color: "#1B1B1B",
  },
  {
    title: "Collaboration & Sharing",
    items: [
      "Shared dashboards & reports",
      "Commenting & annotations",
      "Team access management",
    ],
    color: "#015E8F",
  },
  {
    title: "Ai-Powered Insights",
    items: [
      "Auto-generated reports",
      "Anomaly alerts & trend detection",
      "Forecasting & 'what-if' analysis",
    ],
    color: "#1B1B1B",
  },
];

export default function ServicesSection() {
  return (
    <Box sx={{
      py: 4, px: 4, textAlign: "center", maxWidth: "1300px",
      width: "100%",
      mx: "auto",
    }}>
      <Typography sx={{
        fontWeight: 700,
        fontSize: "70px",
        color: "#1b1b1b",
        fontFamily: "var(--font-plus-jakarta-sans)",
            [theme.breakpoints.down("xl")]: {
      fontSize: "56px", // 70px → 56px (20% smaller)
    },
      }} >
        Our Services
      </Typography>
      <Typography sx={{
        fontWeight: 400,
        fontSize: '26px',
        color: "#484848",
        fontFamily: "var(--font-poppins)",
          [theme.breakpoints.down("xl")]: {
      fontSize: "20.8px", // 26px → 20.8px (20% smaller)
    },
      }} mb={8}>
        Specialized solutions in Data Engineering, BI, and GenAI — <br /> built to help your team move faster and smarter.
      </Typography>

      <Grid container spacing={3} justifyContent="center">
        {services.map((service, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card
              sx={{
                backgroundColor: service.color,
                color: "white",
                borderRadius: '19.34px',
                height: "100%",
                pt: 4,
                px: 2,
                pb: 8,
                position: 'relative',
                '--Paper-shadow': 'none !important',
                '--Paper-overlay': 'none !important',
              }}
            >
              <CardContent>
                <Typography sx={{
                  //fontweight: 700,
                  fontWeight:"bold",
                  fontSize: '28.02px',
                  textAlign: 'left',
                  lineHeight: '2.25rem',
                  fontFamily: "var(--font-plus-jakarta-sans)"
                }} mb={2}>
                  {service.title}
                </Typography>
                <List>
                  {service.items.map((item, i) => (

                    <Box key={i} sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1.5,
                      mb: 2
                    }} >
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="6" cy="6" r="5.5" fill="url(#paint0_linear_883_544)" stroke="white" />
                        <defs>
                          <linearGradient id="paint0_linear_883_544" x1="-3.29216" y1="15.2785" x2="10.3773" y2="3.68115" gradientUnits="userSpaceOnUse">
                            <stop stop-color="#005E8F" />
                            <stop offset="0.64" stop-color="#08A699" />
                            <stop offset="1" stop-color="#5FBE78" />
                          </linearGradient>
                        </defs>
                      </svg>
                      <Typography sx={{
                        fontWeight: 400,
                        fontSize: "18px",
                        fontFamily: "var(--font-poppins)"
                      }} >
                        {item}
                      </Typography>

                    </Box>


                  ))}
                </List>
              </CardContent>

              <Image
                src="/semiCircle9.png"
                alt="Semi Circle Decoration"
                width={100}
                height={100}
                style={{
                  position: "absolute",
                  bottom: 0,
                  right: 0,
                }}
              />
            </Card>
          </Grid>
        ))}

        <Grid item xs={12} sm={6} md={4}>
                                <Link
                component={NextLink}
                prefetch={true}
                href="/auth/login"
                underline="hover"

              >
          <Card
            sx={{
              border: "2px solid #00ADED",
              borderRadius: '19.34px',
              height: "100%",
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "flex-end",
              '--Paper-shadow': 'none !important',
              '--Paper-overlay': 'none !important',
              bgcolor: '#EFFBFF',
              px: 3
            }}
          >
            <CardContent sx={{ width: '100%' }}>
              <Box
                sx={{ display: 'flex', justifyContent: 'space-between', width: "100%" }}
              >

                <Typography
                  sx={{
                    fontWeight: 400,
                    fontSize: '48px',
                    color: "#00ADED",
                    lineHeight: "3rem",
                    textAlign: 'left',
                    fontFamily: "var(--font-outfit)",
                    textDecoration: "none",
                  }}
                >
                  Get <Box />
                  Started
                </Typography>
                

                <Box sx={{ float: "right" }}>
                  <svg width="102" height="102" viewBox="0 0 102 102" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M30 72L70 32" stroke="#00ADED" strokeWidth="6" strokeLinecap="square" strokeLinejoin="round" />
                    <path d="M29.75 29.75L72.25 29.75L72.25 72.25" stroke="#00ADED" strokeWidth="6" strokeLinecap="square" />
                  </svg>

                </Box>



              </Box>
            </CardContent>
          </Card>
          </Link>
        </Grid>
      </Grid>
    </Box>
  );
}
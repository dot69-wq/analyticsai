"use client";

import {
  Box,
  Grid,
  Typography,
  Card,
  CardContent,
  List,
  Link,
} from "@mui/material";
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
    items: [
      "Embedded analytics",
      "API integrations & SDKs",
      "Plugin development",
    ],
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
    title: "AI-Powered Insights",
    items: [
      "Auto-generated reports",
      "Anomaly alerts & trend detection",
      "Forecasting & what-if analysis",
    ],
    color: "#1B1B1B",
  },
];

export default function ServicesSection() {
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
      <Typography
        sx={{
          fontWeight: 700,
          fontSize: {
            xs: "36px",
            sm: "44px",
            md: "56px",
            xl: "70px",
          },
          color: "#1b1b1b",
          fontFamily: "var(--font-plus-jakarta-sans)",
        }}
      >
        Our Services
      </Typography>

      <Typography
        sx={{
          mt: 2,
          fontWeight: 400,
          fontSize: {
            xs: "16px",
            sm: "18px",
            md: "20.8px",
            xl: "26px",
          },
          color: "#484848",
          fontFamily: "var(--font-poppins)",
        }}
        mb={{ xs: 5, md: 8 }}
      >
        Specialized solutions in Data Engineering, BI, and GenAI — <br />
        built to help your team move faster and smarter.
      </Typography>

      {/* Services Grid */}
      <Grid container spacing={3} justifyContent="center">
        {services.map((service, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card
              sx={{
                backgroundColor: service.color,
                color: "white",
                borderRadius: "19.34px",
                height: "100%",
                pt: { xs: 3, md: 4 },
                px: { xs: 2, md: 3 },
                pb: { xs: 6, md: 8 },
                position: "relative",
                boxShadow: "none",
              }}
            >
              <CardContent>
                <Typography
                  sx={{
                    fontWeight: 700,
                    fontSize: {
                      xs: "20px",
                      sm: "22px",
                      md: "24px",
                      xl: "28px",
                    },
                    textAlign: "left",
                    lineHeight: "1.4",
                    fontFamily: "var(--font-plus-jakarta-sans)",
                  }}
                  mb={2}
                >
                  {service.title}
                </Typography>

                <List sx={{ p: 0 }}>
                  {service.items.map((item, i) => (
                    <Box
                      key={i}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1.5,
                        mb: 2,
                      }}
                    >
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 12 12"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <circle
                          cx="6"
                          cy="6"
                          r="5.5"
                          fill="url(#paint0)"
                          stroke="white"
                        />
                        <defs>
                          <linearGradient
                            id="paint0"
                            x1="-3"
                            y1="15"
                            x2="10"
                            y2="4"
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
                            xs: "14px",
                            sm: "15px",
                            md: "16px",
                            xl: "18px",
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

              <Image
                src="/semiCircle9.png"
                alt="Decoration"
                width={90}
                height={90}
                style={{
                  position: "absolute",
                  bottom: 0,
                  right: 0,
                }}
              />
            </Card>
          </Grid>
        ))}

        {/* CTA Card */}
        <Grid item xs={12} sm={6} md={4}>
          <Link
            component={NextLink}
            href="/auth/login"
            underline="none"
          >
            <Card
              sx={{
                border: "2px solid #00ADED",
                borderRadius: "19.34px",
                height: "100%",
                display: "flex",
                alignItems: "flex-end",
                bgcolor: "#EFFBFF",
                px: { xs: 2, md: 3 },
                boxShadow: "none",
              }}
            >
              <CardContent sx={{ width: "100%" }}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Typography
                    sx={{
                      fontWeight: 400,
                      fontSize: {
                        xs: "28px",
                        sm: "34px",
                        md: "40px",
                        xl: "48px",
                      },
                      color: "#00ADED",
                      lineHeight: 1.1,
                      textAlign: "left",
                      fontFamily: "var(--font-outfit)",
                    }}
                  >
                    Get <br />
                    Started
                  </Typography>

                  <svg
                    width="72"
                    height="72"
                    viewBox="0 0 102 102"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M30 72L70 32"
                      stroke="#00ADED"
                      strokeWidth="6"
                      strokeLinecap="square"
                    />
                    <path
                      d="M29.75 29.75L72.25 29.75L72.25 72.25"
                      stroke="#00ADED"
                      strokeWidth="6"
                      strokeLinecap="square"
                    />
                  </svg>
                </Box>
              </CardContent>
            </Card>
          </Link>
        </Grid>
      </Grid>
    </Box>
  );
}

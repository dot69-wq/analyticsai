// app/components/PricingPlans.tsx
"use client";

import React from "react";
import { Box, Button, Card, CardContent, Typography, Grid, List, ListItem, ListItemText } from "@mui/material";

interface Plan {
  title: string;
  price: string;
  description: string;
  features: string[];
  buttonText: string;
  buttonVariant: "contained" | "outlined";
}

const plans: Plan[] = [
  {
    title: "Starter",
    price: "Free",
    description: "Get started for free with basic dashboards and AI queries",
    features: [
      "1 Creator, 3 Viewers",
      "Connect Excel/CSV & Postgres",
      "5 Dashboards",
      "Manual Refresh",
      "20 AI Queries/month",
      "Public sharing only",
      "Community Support",
    ],
    buttonText: "Start for Free",
    buttonVariant: "outlined",
  },
  {
    title: "Growth",
    price: "$49",
    description: "Powerful analytics and AI for growing data teams",
    features: [
      "3 Creators, 15 Viewers included",
      "Connect to all major databases",
      "50 Dashboards, Scheduling & Alerts",
      "AI-powered SQL + Chart Comments",
      "Embed dashboards with tokens",
      "Role-based access & RLS",
    ],
    buttonText: "Start Free Trial",
    buttonVariant: "contained",
  },
  {
    title: "Enterprise",
    price: "Custom Pricing",
    description: "Custom solutions for large teams with advanced needs",
    features: [
      "Unlimited users & dashboards",
      "VPC / Private Cloud setup",
      "Real-time refresh, cross-dashboard alerts",
      "AI Forecasting + What-If Analysis",
      "White-label, SCIM, HIPAA, SLA",
      "Dedicated Manager + Slack Support",
    ],
    buttonText: "Talk to Sales",
    buttonVariant: "outlined",
  },
];

export default function PricingPlans() {
  return (
    <Box sx={{ mt: 8 }}>
      <Grid container spacing={3} justifyContent="center">
        {plans.map((plan, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card
              sx={{
                height: "100%",
                backgroundColor: index === 1 ? "#111" : "#000",
                borderRadius: "16px",
                border: "1px solid #333",
                color: "white",
                px:1.5,
                pt:3,
                pb:1,
              }}
            >
              <CardContent sx={{
                display:'flex',
                flexDirection:'column',
                justifyContent:'space-between',
                height:'100%',
              }}>

                <Box>

                    <Typography sx={{ 
                        fontWeight: 600,
                        fontSize: '13.52px',
                        color: '#C8C8CD',
                        textAlign: 'left',
                        fontFamily: "var(--font-unbounded)"
                    }}>
                    {plan.title}
                    </Typography>

                    <Typography sx={{ 
                        fontWeight: 600,
                        fontSize: '32px',
                        color: '#fff',
                        textAlign: 'left',
                        fontFamily: "var(--font-unbounded)",
                        my: 2,
                    }}>
                    {plan.price} 
                    <span style={{
                        fontWeight: 400,
                        fontSize: '17.38px',
                        fontFamily: "var(--font-poppins)",
                        }}
                        >{index === 1 ? '/month per Creator' :''}</span> 

                    </Typography>

                    <Typography sx={{ 
                        fontWeight: 400,
                        fontSize: '17.38px',
                        color: '#C8C8CD',
                        textAlign: 'left',
                        fontFamily: "var(--font-poppins)",
                        my: 2,
                    }}>
                    {plan.description}
                    </Typography>

                    <List dense>
                    {plan.features.map((feature, i) => (
                        <ListItem key={i} sx={{ p: 0.5 }}>
                        <ListItemText sx={{ fontWeight: 400,
                            fontSize: '17.38px',
                            color: '#C8C8CD',
                            textAlign: 'left',
                            fontFamily: "var(--font-poppins)"
                            }} primary={`✓ ${feature}`}
                        />
                        </ListItem>
                    ))}
                    </List>

                </Box>

                <Button
                  fullWidth
                  variant={plan.buttonVariant}
                  sx={{
                    mt: 2,
                    borderRadius: "22px",
                    backgroundColor: plan.buttonVariant === "contained" ? "#00C6FF" : "transparent",
                    color: plan.buttonVariant === "contained" ? "#000" : "#fff",
                    "&:hover": {
                      backgroundColor: plan.buttonVariant === "contained" ? "#00A6D6" : "#111",
                    },
                    fontWeight: 600,
                    fontSize: '13.52px',
                    textTransform: 'uppercase',
                    py: 1.5,
                  }}
                >
                  {plan.buttonText.toUpperCase()}
                </Button>

              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

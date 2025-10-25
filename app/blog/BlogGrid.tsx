// app/components/BlogGrid.tsx
"use client";

import React from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Grid,
  Typography,
} from "@mui/material";

interface BlogCardProps {
  image: string;
  title: string;
  author: string;
  date: string;
}

const blogPosts: BlogCardProps[] = [
  {
    image: "/image1.png",
    title: "Ask your data with natural language in Solvio",
    author: "Priya N",
    date: "29 Jul 2025",
  },
  {
    image: "/image2.png",
    title: "New in Solvio: Scheduling, alerts, and exports",
    author: "Product Team",
    date: "21 Jul 2025",
  },
  {
    image: "/image3.png",
    title: "Caching strategies for fast dashboards on big data",
    author: "Ravi K",
    date: "15 Jul 2025",
  },
  {
    image: "/image4.png",
    title: "Dashboard layout patterns that users understand",
    author: "Data Team",
    date: "30 Jun 2025",
  },
  {
    image: "/image1.png",
    title: "Connect Snowflake & model metrics with dbt & YAML",
    author: "Anjul",
    date: "24 Jun 2025",
  },
  {
    image: "/image2.png",
    title: "From 12 sources to one dashboard in healthcare",
    author: "Renee D",
    date: "18 Jun 2025",
  },
];

const BlogGrid: React.FC = () => {
  return (
    <Box sx={{ px: { xs: 0 }, py: 6 }}>
      <Grid container spacing={4}>
        {blogPosts.map((post, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card
              sx={{
                borderRadius: 0,
                //boxShadow: "0px 4px 10px rgba(0,0,0,0.1)",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                  '--Paper-shadow': 'none !important',
                '--Paper-overlay': 'none !important',
                bgcolor:'transparent'
              }}
            >
              <CardMedia
                component="img"
                height="380"
                image={post.image}
                alt={post.title}
                sx={{ m:2 }}
              />
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography
                  sx={{ minHeight: "48px",
                    fontFamily: "var(--font-poppins)",
                    fontWeight: 500,
                    fontSize: '20px',
                    textAlign: 'left',
                    mb: 3,
                    color:'#000'
                   }}
                >
                  {post.title}
                </Typography>
                <Box display="flex" alignItems="center" mt={2}>
                    <svg style={{margin: '0 8px 0 0'}} width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clip-path="url(#clip0_883_1135)">
                        <path d="M20 12.5C20 15.2625 17.7625 17.5 15 17.5C12.2375 17.5 10 15.2625 10 12.5C10 9.7375 12.2375 7.5 15 7.5C17.7625 7.5 20 9.7375 20 12.5Z" fill="#00ADED"/>
                        <path fillRule="evenodd" clipRule="evenodd" d="M15 30C23.2875 30 30 23.2875 30 15C30 6.7125 23.2875 0 15 0C6.7125 0 0 6.7125 0 15C0 23.2875 6.7125 30 15 30ZM22.8375 26.3C26.4125 23.8125 28.75 19.6875 28.75 15C28.75 7.4 22.6 1.25 15 1.25C7.4 1.25 1.25 7.4 1.25 15C1.25 19.6875 3.5875 23.8125 7.1625 26.3C8.04375 24.65 10.8875 20 15 20C19.1125 20 21.95 24.65 22.8375 26.3Z" fill="#00ADED"/>
                        </g>
                        <defs>
                        <clipPath id="clip0_883_1135">
                        <rect width="30" height="30" fill="white"/>
                        </clipPath>
                        </defs>
                    </svg>

                  <Typography sx={{ 
                    fontFamily: "var(--font-poppins)",
                    fontWeight: 500,
                    fontSize: '16px',
                    color:'#000'
                   }}>
                    {post.author}
                  </Typography>
                  <Typography
                    sx={{ 
                    fontFamily: "var(--font-poppins)",
                    fontWeight: 500,
                    fontSize: '16px',
                    color: '#737373',
                    ml: 3,
                   }}
                  >
                    {post.date}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Box textAlign="center" mt={5}>
        <Button
          variant="outlined"
          sx={{
            borderRadius: 1,
            px: 4,
            py: 1,
            textTransform: "none",
            fontWeight: 600,
            color: '#000',
          }}
        >
          View More
        </Button>
      </Box>
    </Box>
  );
};

export default BlogGrid;

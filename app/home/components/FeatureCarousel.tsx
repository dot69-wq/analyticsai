"use client";

import React from "react";
import { useKeenSlider } from "keen-slider/react";
import Image from "next/image";
import "keen-slider/keen-slider.min.css";

import {
    Box,
    Card,
    CardContent,
    Typography,
    useMediaQuery,
    useTheme,
} from "@mui/material";

const features = [
    {
        id: 1,
        title: "SQL Ai Editor",
        description:
            "Write SQL queries in plain language with AI assistance, then preview results instantly and debug issues faster than ever.",
    },
    {
        id: 2,
        title: "Orchestration",
        description:
            "Automate SQL, Python, and DBT tasks with ease, while tracking every run, monitoring performance, and managing retries seamlessly.",
    },
    {
        id: 3,
        title: "Dashboard Builder",
        description:
            "Easily combine multiple charts into interactive dashboards, apply powerful filters for deeper analysis, and customize layouts to fit your team's needs.",
    },
    {
        id: 4,
        title: "Data Monitoring",
        description:
            "Track your pipelines with real-time monitoring and get alerts when anomalies occur.",
    },
];

const FeatureSlider = () => {

      const theme = useTheme();
  const isBelowXl = useMediaQuery(theme.breakpoints.down("xl"));

    const [sliderInstanceRef, slider] = useKeenSlider<HTMLDivElement>({
        slides: { perView: 3, spacing: 16 },
        breakpoints: {
            "(max-width: 900px)": {
                slides: { perView: 1, spacing: 10 },
            },
        },
    });

    return (
        <Box sx={{
            maxWidth: "1300px",
            width: "100%",
        }}>
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "flex-end",
                    gap: 1,
                    my: 1,
                }}
            >
                <Box
                    onClick={() => slider.current?.prev()}
                    sx={{
            cursor: "pointer",
        }}
                >
                    <svg width="52" height="52" viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="25.814" cy="25.814" r="25.814" fill="#ECECEC" />
                        <path d="M17.3994 26.5532L23.6785 32.8323C23.8751 33.0289 24.1417 33.1393 24.4197 33.1393C24.6978 33.1393 24.9644 33.0289 25.161 32.8323C25.3576 32.6357 25.4681 32.369 25.4681 32.091C25.4681 31.8129 25.3576 31.5463 25.161 31.3497L20.6689 26.8593H33.4886C33.7662 26.8593 34.0324 26.749 34.2286 26.5528C34.4249 26.3565 34.5352 26.0903 34.5352 25.8128C34.5352 25.5352 34.4249 25.269 34.2286 25.0728C34.0324 24.8765 33.7662 24.7663 33.4886 24.7663H20.6689L25.1593 20.2732C25.3559 20.0766 25.4663 19.81 25.4663 19.532C25.4663 19.2539 25.3559 18.9873 25.1593 18.7907C24.9627 18.5941 24.696 18.4836 24.418 18.4836C24.14 18.4836 23.8733 18.5941 23.6767 18.7907L17.3977 25.0698C17.3001 25.1671 17.2227 25.2828 17.1699 25.4101C17.1172 25.5375 17.0901 25.674 17.0903 25.8118C17.0905 25.9497 17.1178 26.0861 17.1709 26.2134C17.2239 26.3406 17.3016 26.4561 17.3994 26.5532Z" fill="#0E0E0E" />
                    </svg>


                </Box>
                <Box
                    onClick={() => slider.current?.next()}
                    sx={{
            cursor: "pointer",
        }}
                >
                    <svg width="52" height="52" viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="26.186" cy="25.814" r="25.814" fill="#00ADED" />
                        <path d="M34.6006 26.5532L28.3215 32.8323C28.1249 33.0289 27.8583 33.1393 27.5803 33.1393C27.3022 33.1393 27.0356 33.0289 26.839 32.8323C26.6424 32.6357 26.5319 32.369 26.5319 32.091C26.5319 31.8129 26.6424 31.5463 26.839 31.3497L31.3311 26.8593H18.5114C18.2338 26.8593 17.9676 26.749 17.7714 26.5528C17.5751 26.3565 17.4648 26.0903 17.4648 25.8128C17.4648 25.5352 17.5751 25.269 17.7714 25.0728C17.9676 24.8765 18.2338 24.7663 18.5114 24.7663H31.3311L26.8407 20.2732C26.6441 20.0766 26.5337 19.81 26.5337 19.532C26.5337 19.2539 26.6441 18.9873 26.8407 18.7907C27.0373 18.5941 27.304 18.4836 27.582 18.4836C27.86 18.4836 28.1267 18.5941 28.3233 18.7907L34.6023 25.0698C34.6999 25.1671 34.7773 25.2828 34.8301 25.4101C34.8828 25.5375 34.9099 25.674 34.9097 25.8118C34.9095 25.9497 34.8822 26.0861 34.8291 26.2134C34.7761 26.3406 34.6984 26.4561 34.6006 26.5532Z" fill="white" />
                    </svg>

                </Box>
            </Box>

            <Box sx={{ position: "relative", py: 4,
                 px:4,
                  background: "#00ADED", borderRadius: '40px',mx:2 }}>
                <Box ref={sliderInstanceRef} className="keen-slider">
                    {features.map((feature, index) => (
                        <Box key={feature.id} className="keen-slider__slide">
                            <Card
  sx={{
    display: "flex",          // stretch
    flexDirection: "column",  // vertical layout
    height: "100%",           // take full height of slide
    borderRadius: { xs: "13.5px", xl: "19.34px" }, // 30% decrease
    bgcolor: index === 2 ? "#fff" : "#00729C",
    color: index === 2 ? "#000" : "#fff",
    px: { xs: 2.4, xl: 2 },   // 30% decrease
    py: { xs: 1.7, xl: 1 },   // 30% decrease
    //mx: { xs: 0.7, xl: 1 },   // 30% decrease
    //width: { xs: "245px", xl: "350px" }, // 30% decrease
    position: "relative",
    width: '100%'
  }}
>
  <CardContent sx={{ mt: { xs: 9, xl: 13 } }}> {/* 30% decrease */}
    <Typography
      sx={{
        fontWeight: 700,
        fontSize: { xs: "21.7px", xl: "30.94px" }, // 30% decrease
      }}
      gutterBottom
    >
      {feature.title}
    </Typography>
    <Typography
      sx={{
        fontWeight: 400,
        fontSize: { xs: "12.6px", xl: "18px" }, // 30% decrease
        lineHeight: isBelowXl ? '1.5rem' : '2rem',
      }}
    >
      {feature.description}
    </Typography>
  </CardContent>

  <Box
    sx={{
      position: "absolute",
      top: 0,
      left: 0,
    }}
  >
    <Image
      src={index === 2 ? "/semiCircle8.png" : "/semiCircle7.png"} // local image in /public folder
      alt="Vercel Logo"
      height={isBelowXl ? 84 : 120} // 30% decrease
      width={isBelowXl ? 84 : 120}  // 30% decrease
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        zIndex: 9999,
      }}
    />
    <Typography
      sx={{
        fontWeight: 800,
        fontSize: { xs: "32.5px", xl: "46.41px" }, // 30% decrease
        color: index === 2 ? "#00ADED" : "#fff",
        mt: { xs: 1.4, xl: 2 }, // 30% decrease
        ml: { xs: 1.4, xl: 2 }, // 30% decrease
      }}
    >
      {`0${feature.id}`}
    </Typography>
  </Box>
</Card>

                        </Box>
                    ))}
                </Box>
            </Box>
        </Box>
    );
};

export default FeatureSlider;
































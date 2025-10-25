"use client";

import React, { useState } from "react";
import {
  Box,
  Typography,
  Button,
  TextField,
  IconButton,
  Divider,
  useTheme,
  useMediaQuery,
  Link,
} from "@mui/material";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import Image from "next/image";
import NextLink from "next/link";
import { useRouter } from "next/navigation";
import { AxiosPost } from "@/api";
import { showAlert } from "@/store/slices/alertSlice";
import { useDispatch } from "react-redux";
import { AxiosError } from "axios";
import { emailRegex } from "@/constants/Regex";

export default function Footer() {
  const theme = useTheme();
  const isBelowXl = useMediaQuery(theme.breakpoints.down("xl"));

  // Calculate responsive values (20% reduction when below xl)
  const headingFontSize = isBelowXl ? "36px" : "52.5px";
  const headingLineHeight = isBelowXl ? "3.15rem" : "3.95rem";
  const headingWidth = isBelowXl ? "31.5rem" : "38.25rem";
  const subHeadingFontSize = isBelowXl ? "22.4px" : "28px";
  const bodyFontSize = isBelowXl ? "12.6px" : "15.75px";
  const captionFontSize = isBelowXl ? "11.2px" : "14px";
  const buttonPaddingX = isBelowXl ? 2.8 : 3.5;
  const buttonPaddingY = isBelowXl ? 0.9 : 1.05;
  const sectionWidth = isBelowXl ? "280px" : "350px";
  const linkLineHeight = isBelowXl ? "32.9px" : "41.15px";
  const bodyLineHeight = isBelowXl ? "1.75rem" : "2.1rem";
  const subHeadingLineHeight = isBelowXl ? "1.4rem" : "1.75rem";
  const newsletterLineHeight = isBelowXl ? "1.2rem" : "1.4rem";


  const linkCss = {
    fontWeight: 500,
    fontSize: bodyFontSize,
    lineHeight: linkLineHeight,
    fontFamily: "var(--font-outfit)",
    cursor: "pointer",
  }

  const router = useRouter();
  const dispatch = useDispatch();

  const [subscriberInput, setSubscriberInput] = useState("");
  const [errors, setErrors] = useState('');

  const onSubscriberClick = async () => {

  
            //setIsSubmitting(true);
            let formErrors = ''; // ⬅️ clone instead of referencing
    
            if (!subscriberInput) {
                formErrors = "e mail is required.";
            } else if (!emailRegex.test(subscriberInput)) {
                        formErrors = "Invalid email format.";
                    }
    
            setErrors(formErrors);

      if(!formErrors){
        try {
      const res = await AxiosPost({
        endPoint: "subscriber",
        payload: { email: subscriberInput },
      });

      if (res?.data?.status === 'success') {
        dispatch(showAlert({ message: res?.data?.message, severity: "success" }));
      }

      setSubscriberInput("")

    } catch (error) {
      const err = error as AxiosError<{ message: string }>;

      dispatch(
        showAlert({
          message: err.response?.data?.message || "Something went wrong",
          severity: "error",
        })
      );
    } finally {

    }
      }

    
  }

  return (
    <Box sx={{
      backgroundColor: "#1B1B1B",
      color: "#fff",
      padding: isBelowXl ? "48px 44.8px 32px 44.8px" : "60px 56px 40px 56px",
      position: 'relative'
    }}>
      {/* Top CTA */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        <Typography sx={{
          fontWeight: 500,
          fontSize: headingFontSize,
          width: { xs: "100%", md: headingWidth },
          mb: 4,
          lineHeight: headingLineHeight,
          fontFamily: "var(--font-plus-jakarta-sans)"
        }}>
          Transform Your Data Workflow Today
        </Typography>

        <Link
          component={NextLink}
          prefetch={true}
          href="/auth/register"
          underline="hover"

        >



          <Button
            variant="contained"
            sx={{
              backgroundColor: "#fff",
              color: "#000",
              textTransform: "none",
              px: buttonPaddingX,
              py: buttonPaddingY,
              borderRadius: "8px",
              fontSize: isBelowXl ? "14px" : "20px",
              "&:hover": {
                backgroundColor: "#f1f1f1",
              },
            }}
          >
            Sign Up Now
          </Button>
        </Link>
      </Box>

      <Divider sx={{ borderColor: "#333", mb: 4 }} />

      {/* Footer Content */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 4,
        }}
      >
        {/* Company Info */}
        <Box sx={{ width: { xs: "100%", md: sectionWidth } }}>
          <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
            <Box
              component="img"
              src="/mainLogo.png"
              alt="Solvio Logo"
              sx={{ height: isBelowXl ? 32 : 40, mr: 1 }}
            />
          </Box>
          <Typography sx={{
            fontWeight: 400,
            fontSize: bodyFontSize,
            mt: 2,
            mb: 4,
            lineHeight: bodyLineHeight,
            fontFamily: "var(--font-outfit)"
          }}>
            Get started with Solvios AI-powered analytics and automation tools
            in minutes.
          </Typography>
          <Typography variant="caption" sx={{ color: "#777", fontSize: captionFontSize, fontFamily: "var(--font-outfit)" }}>
            © 2025 Solvio. All rights reserved.
          </Typography>
        </Box>

        {/* Links */}
        <Box sx={{
          display: "flex",
          width: { xs: "100%", md: isBelowXl ? "10.4rem" : "13rem" },
          justifyContent: "space-between"
        }}>
          <Box>
            <Typography sx={linkCss}>
              Home
            </Typography>
            <Typography sx={linkCss}
              onClick={() => {
                router.push("/sql")
              }}
            >
              Product
            </Typography>
            <Typography sx={linkCss}>
              Solutions
            </Typography>
          </Box>

          <Box>
            <Typography sx={linkCss}
              onClick={() => {
                router.push("/pricing")
              }}
            >
              Pricing
            </Typography>
            <Typography sx={linkCss}>
              Contact
            </Typography>
          </Box>
        </Box>

        {/* Newsletter */}
        <Box sx={{ width: { xs: "100%", md: sectionWidth } }}>
          <Typography sx={{
            fontWeight: 500,
            fontSize: subHeadingFontSize,
            mb: 2,
            width: isBelowXl ? "11.4rem" : "14rem",
            lineHeight: subHeadingLineHeight,
            fontFamily: "var(--font-outfit)"
          }}>
            Subscribe to our newsletter
          </Typography>
          <Typography sx={{
            fontWeight: 400,
            fontSize: bodyFontSize,
            mb: 1,
            lineHeight: newsletterLineHeight,
            fontFamily: "var(--font-outfit)"
          }}>
            Get product updates, AI insights, and best practices in your inbox.
          </Typography>

          <Box sx={{ display: "flex" }}>
            <TextField
              variant="outlined"
              placeholder="Enter your email"
              fullWidth
              value={subscriberInput}
              onChange={(event) => setSubscriberInput(event.target.value)}
              autoComplete="new-password"   // ✅ disables browser suggestion reliably
              error={!!errors}
              helperText={errors}
              InputProps={{
                sx: {
                  borderRadius: "20px",
                  backgroundColor: "#fff",
                  fontSize: isBelowXl ? "14px" : "16px",
                  height: isBelowXl ? "44px" : "56px",
                  color: "#000",
                  pl: '0.5rem',
                  "& .MuiInputBase-input::placeholder": {
                    color: "#7B7B7B",   // your color
                    //opacity: 1,     // default is 0.5, set to 1 if you want solid color
                    pl: '0.1rem'
                  }
                },
              }}
              sx={{ mr: 2 }}
            />
            <IconButton
              sx={{
                backgroundColor: "#00ADED",
                color: "#fff",
                borderRadius: "20px",
                "&:hover": { backgroundColor: "#0095cc" },
                width: isBelowXl ? "3.2rem" : "4rem",
                height: isBelowXl ? "44px" : "56px"
              }}
              onClick={onSubscriberClick}
            >
              <ArrowForwardIosIcon fontSize={isBelowXl ? "small" : "medium"} />
            </IconButton>
          </Box>
        </Box>
      </Box>

      <Image
        src="/semiCircle5.png"   // local image in /public folder
        alt="Vercel Logo"
        width={30}
        height={175}
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          zIndex: 9999
        }}
      />

      <Image
        src="/semiCircle6.png"   // local image in /public folder
        alt="Vercel Logo"
        height={80}
        width={155}
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          zIndex: 9999
        }}
      />


    </Box>
  );

}
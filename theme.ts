"use client";
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  typography: {
    fontFamily: "var(--font-inter)",
  },
  components: {
    MuiTextField: {
      defaultProps: {
        variant: "filled",
        InputLabelProps: {
          shrink: true, // Force label to always stay "shrink"
        },
      },
    },
    MuiFilledInput: {
      styleOverrides: {
        root: {
          backgroundColor: "#404040",
          borderRadius: "14px",
          "&:hover, &.Mui-focused": {
            backgroundColor: "#505050",
          },
        },
        input: {
          color: "white",
          padding: "14px 15px",
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          color: "#aaaaaa",
          transform: "translate(12px, 14px) scale(1)",
          "&.Mui-focused, &.MuiFormLabel-filled": {
            transform: "translate(12px, 8px) scale(0.75)", // Adjust as needed
            color: "#ffffff",
          },
        },
      },
    },
  },
});

export default theme;

export const lightTheme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#016A91", // Your blue color
    },
    secondary: {
      main: "#9c27b0",
    },
    background: {
      default: "#f5f5f5", // Light gray background
      paper: "#ffffff", // White for paper/card elements
    },
    text: {
      primary: "#1B1B1B", // Dark text for light mode
      secondary: "#404040",
    },
  },
  components: {
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiFilledInput-root": {
            backgroundColor: "#e0e0e0", // Light gray for inputs
            color: "#1B1B1B", // Dark text
          },
        },
      },
    },
  },
});

export const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#016A91", // Keep your blue color
    },
    secondary: {
      main: "#ce93d8",
    },
    background: {
      default: "#000", // Your current dark background
      paper: "#404040", // Dark gray for paper/card elements
    },
    text: {
      primary: "#F5F5F5", // White text for dark mode
      secondary: "#A3A3A3",
    },
  },
  // Keep your existing dark mode styles
});

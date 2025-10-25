// src/components/ThemeToggle.tsx
"use client";

import { useTheme } from "@/context/ThemeContext";
import { IconButton } from "@mui/material";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";

export const ThemeToggle = () => {
  const { mode, toggleTheme } = useTheme(); // Changed from 'theme' to 'mode'

  return (
    <IconButton
      onClick={toggleTheme}
      color="inherit"
      sx={{ position: "absolute", right: "2rem", top: "0.5rem", zIndex: 999 }}
    >
      {mode === "dark" ? <Brightness7Icon /> : <Brightness4Icon />}
    </IconButton>
  );
};

// src/app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import { ReactNode } from "react";
import { ReduxProvider } from "@/store/Provider";
import Main from "./main";
import AlertNotification from "@/components/AlertNotification";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v13-appRouter";
import { CssBaseline } from "@mui/material";
import AlertDialog from "@/components/DailogBox";
import { CustomThemeProvider } from "@/context/ThemeContext";
import { ThemeToggle } from "@/components/ThemeToggle";
import { inter, outfit, plusJakartaSans, poppins, unbounded } from "@/fonts";

export const metadata: Metadata = {
  title: "LakeFront AI",
  description: "Generative AI Analytics platform",
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${plusJakartaSans.variable} ${outfit.variable} ${poppins.variable} ${unbounded.variable}`}>
        <AppRouterCacheProvider>
          <ReduxProvider>
            <CustomThemeProvider>
              <CssBaseline />
              <ThemeToggle />
              <AlertNotification />
              <AlertDialog />
              <Main>{children}</Main>
            </CustomThemeProvider>
          </ReduxProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}

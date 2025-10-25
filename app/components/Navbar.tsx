"use client";

import React from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import NextLink from "next/link";
import { usePathname, useRouter } from "next/navigation";

const navItems = ["Services", "Product", "About Us", "Blog", "Contact"];

export default function NavbarLandingPage() {
    const pathname = usePathname();
    const router = useRouter();
    const getHref = (item: string) => {
        const slug = item.toLowerCase().replace(/\s+/g, "-");
        return `/${slug}`;
    };

    return (
        <AppBar
            position="sticky"
            sx={{
                backgroundColor: "#fff",
                boxShadow: "none",
                padding: "28px 56px",
            }}
        >
            <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
                {/* Left Logo */}

                <Box
                    component="img"
                    src="/blackLogo.png" // <-- replace with your logo path
                    alt="Solvio Logo"
                    sx={{
                        marginRight: 1, 
                        width: {
          lg: 175,     // 1200px and up
          xl: 200.56536865234375      // 1536px and up
        } ,
                        height: {
          lg: 52,     // 1200px and up
          xl: 57      // 1536px and up
        },
                        cursor: 'pointer'
                    }}

                />

                <Box sx={{ display: "flex", alignItems: "center", gap: {
          lg: 4,     // 1200px and up
          xl: 7     // 1536px and up
        } }}>
                    {/* Center Nav Items */}
                    <Box sx={{ flexGrow: 1, display: "flex", justifyContent: "center", gap:{
          lg: 4,     // 1200px and up
          xl: 7     // 1536px and up
        } }}>
                        {navItems.map((item, index) => {
                            const href = getHref(item);
                            const isActive = pathname === href;

                            return (
                                <Link
                                    key={index}
                                    component={NextLink}
                                    href={href}
                                    prefetch
                                    sx={{
                                        fontWeight: isActive ? 600 : 400,
                                        fontSize:  {
          lg: '18px',     // 1200px and up
          xl: '20px'      // 1536px and up
        },
                                        textDecoration: "none",
                                        color: isActive ? "#000" : "#1b1b1b", // active = primary blue
                                        mx: 2, // spacing between items
                                    }}
                                >
                                    {item}
                                </Link>
                            );
                        })}
                    </Box>

                    {/* Right Login Button */}
                    <Button
                        variant="contained"
                        size="large"
                        sx={{
                            backgroundColor: "#00ADED",
                            textTransform: "none",
                            borderRadius: "20px",
                            fontWeight: 600,
                            fontSize:  {
          lg: '12px',     // 1200px and up
          xl: '14px'      // 1536px and up
        },

                            "&:hover": {
                                backgroundColor: "#0095cc",
                            },
                        }}
                        onClick={() => {
                            router.push("/auth/login")
                             }}
                    >
                        GET STARTED
                    </Button>
                </Box>
            </Toolbar>
        </AppBar>
    );
}

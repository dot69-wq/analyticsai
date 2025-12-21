"use client";

import React, { useState } from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import NextLink from "next/link";
import { usePathname, useRouter } from "next/navigation";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";

const navItems = ["Services", "Product", "About Us", "Blog", "Contact"];

export default function NavbarLandingPage() {
    const pathname = usePathname();
    const router = useRouter();
    const [mobileOpen, setMobileOpen] = useState(false);

    const getHref = (item: string) => {
        const slug = item.toLowerCase().replace(/\s+/g, "-");
        return `/${slug}`;
    };

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    const drawer = (
        <Box sx={{ width: 250, padding: 2 }}>
            {/* Logo in Drawer */}
            <Box
                component="img"
                src="/blackLogo.png"
                alt="Solvio Logo"
                sx={{
                    width: 175,
                    height: 52,
                    marginBottom: 1,
                    marginLeft: 1,
                }}
            />
            <Divider />
            <List>
                {navItems.map((item, index) => {
                    const href = getHref(item);
                    const isActive = pathname === href;

                    return (
                        <ListItem
                            key={index}
                            component={NextLink}
                            href={href}
                            onClick={handleDrawerToggle}
                            sx={{
                                paddingLeft: 2,
                                paddingRight: 2,
                                paddingTop: 1.5,
                                paddingBottom: 1.5,
                                borderRadius: 1,
                                backgroundColor: isActive ? "rgba(0, 173, 237, 0.1)" : "transparent",
                                "&:hover": {
                                    backgroundColor: "rgba(0, 173, 237, 0.05)",
                                },
                            }}
                        >
                            <ListItemText
                                primary={
                                    <Typography
                                        sx={{
                                            fontWeight: isActive ? 600 : 400,
                                            fontSize: "16px",
                                            color: isActive ? "#00ADED" : "#1b1b1b",
                                        }}
                                    >
                                        {item}
                                    </Typography>
                                }
                            />
                        </ListItem>
                    );
                })}
            </List>
            <Box sx={{ padding: 2 }}>
                <Button
                    fullWidth
                    variant="contained"
                    size="large"
                    sx={{
                        backgroundColor: "#00ADED",
                        textTransform: "none",
                        borderRadius: "20px",
                        fontWeight: 600,
                        fontSize: "14px",
                        paddingTop: 1,
                        paddingBottom: 1,
                        "&:hover": {
                            backgroundColor: "#0095cc",
                        },
                    }}
                    onClick={() => {
                        handleDrawerToggle();
                        router.push("/auth/login");
                    }}
                >
                    GET STARTED
                </Button>
            </Box>
        </Box>
    );

    return (
        <>
            <AppBar
                position="sticky"
                sx={{
                    backgroundColor: "transparent",
                    boxShadow: "none",
                    padding: {
                        xs: "16px 24px",
                        sm: "20px 32px",
                        md: "24px 40px",
                        lg: "28px 56px",
                    },
                }}
            >
                <Toolbar 
                    sx={{ 
                        display: "flex", 
                        justifyContent: "space-between",
                        padding: "0 !important",
                        minHeight: "auto !important"
                    }}
                >
                    {/* Left Logo */}
                    <Box
                        component="img"
                        src="/blackLogo.png"
                        alt="Solvio Logo"
                        onClick={() => router.push("/")}
                        sx={{
                            cursor: "pointer",
                            width: {
                                xs: 120,
                                sm: 140,
                                md: 160,
                                lg: 175,
                                xl: 200,
                            },
                            height: {
                                xs: 36,
                                sm: 42,
                                md: 48,
                                lg: 52,
                                xl: 57,
                            },
                        }}
                    />

                    {/* Desktop Navigation */}
                    <Box
                        sx={{
                            display: { xs: "none", md: "flex" },
                            alignItems: "center",
                            gap: {
                                md: 4,
                                lg: 5,
                                xl: 7,
                            },
                        }}
                    >
                        {/* Center Nav Items */}
                        <Box
                            sx={{
                                flexGrow: 1,
                                display: "flex",
                                justifyContent: "center",
                                gap: {
                                    md: 3,
                                    lg: 4,
                                    xl: 5,
                                },
                            }}
                        >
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
                                            fontSize: {
                                                md: "16px",
                                                lg: "18px",
                                                xl: "20px",
                                            },
                                            textDecoration: "none",
                                            color: isActive ? "#00ADED" : "#1b1b1b",
                                            whiteSpace: "nowrap",
                                            "&:hover": {
                                                color: "#00ADED",
                                            },
                                        }}
                                    >
                                        {item}
                                    </Link>
                                );
                            })}
                        </Box>

                        {/* Desktop Login Button */}
                        <Button
                            variant="contained"
                            size="large"
                            sx={{
                                display: { xs: "none", md: "inline-flex" },
                                backgroundColor: "#00ADED",
                                textTransform: "none",
                                borderRadius: "20px",
                                fontWeight: 600,
                                fontSize: {
                                    md: "12px",
                                    lg: "13px",
                                    xl: "14px",
                                },
                                padding: {
                                    md: "6px 20px",
                                    lg: "8px 24px",
                                    xl: "10px 28px",
                                },
                                "&:hover": {
                                    backgroundColor: "#0095cc",
                                },
                            }}
                            onClick={() => {
                                router.push("/auth/login");
                            }}
                        >
                            GET STARTED
                        </Button>
                    </Box>

                    {/* Mobile Menu Button */}
                    <IconButton
                        color="inherit"
                        aria-label="open drawer"
                        edge="start"
                        onClick={handleDrawerToggle}
                        sx={{
                            display: { md: "none" },
                            color: "#000",
                        }}
                    >
                        <MenuIcon />
                    </IconButton>
                </Toolbar>
            </AppBar>

            {/* Mobile Drawer */}
            <Drawer
                variant="temporary"
                open={mobileOpen}
                onClose={handleDrawerToggle}
                ModalProps={{
                    keepMounted: true, // Better mobile performance
                }}
                sx={{
                    display: { xs: "block", md: "none" },
                    "& .MuiDrawer-paper": {
                        boxSizing: "border-box",
                        width: 250,
                        bgcolor:"#FFF"
                    },
                    
                }}
            >
                {drawer}
            </Drawer>
        </>
    );
}
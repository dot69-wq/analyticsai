"use client";
import React, { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import { useSelector } from "react-redux";
// import NavbarDasboard from "@/components/NavbarDashboard";
import { Box } from "@mui/material";
import { useRouter, usePathname } from "next/navigation";
import { RootState } from "@/store/store";
import NavbarLandingPage from "../components/Navbar";
import BookDemo from "../components/BookDemo";
import Footer from "../components/Footer";
import Image from "next/image";
import WhyTeamsLoveIt from "../product/TeamLove";

const Main = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();
  const pathname = usePathname();
  const loginCheck = useSelector((state: RootState) => state.loginState);
  const collapsed = useSelector((state: RootState) => state.collapse.collapse);

  const [mobileSideBarOpen, setMobileSideBarOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const toggleMobileSideMenu = () => {
    setMobileSideBarOpen(!mobileSideBarOpen);
  };

  useEffect(() => {
    setIsLoading(true);
    const isLoggedIn = loginCheck?.isLoggedIn;
    const userEmail = loginCheck?.user?.email;

    const publicRoutes = [
      "/auth/login",
      "/auth/register",
      "/auth/forgot-password",
      "/home",
      "/services",
      "/product",
      "/about-us",
      "/contact",
      "/blog",
      "/pricing",
      "/sql"
    ];

    const isPublicRoute = publicRoutes.includes(pathname);


    // first timem when application opens
    if (isLoggedIn === false && !isPublicRoute) {
       router.push("/home");
      return;
    }

    if (isLoggedIn && userEmail && isPublicRoute) {
      router.push(`/${encodeURIComponent(userEmail)}/dashboard`);
      return;
    }

    if (isLoggedIn && userEmail) {
      const allowedPrivatePaths = [
        `/${encodeURIComponent(userEmail)}/dashboard`,
        `/${encodeURIComponent(userEmail)}/orchestration`,
        `/${encodeURIComponent(userEmail)}/connection`,
        `/${encodeURIComponent(userEmail)}/llm`,
        `/${encodeURIComponent(userEmail)}/workflow`,
        `/${encodeURIComponent(userEmail)}/chart`,
      ];

      const isOnValidPrivateRoute = allowedPrivatePaths.some((path) =>
        pathname.startsWith(path)
      );

      if (!isOnValidPrivateRoute && !isPublicRoute) {
        router.push(`/${encodeURIComponent(userEmail)}/dashboard`);
      }
    }

    // Small delay to prevent flickering
    const timer = setTimeout(() => setIsLoading(false), 50);
    return () => clearTimeout(timer);
  }, [loginCheck?.isLoggedIn, loginCheck?.user?.email, pathname, router]);

  const sideBarProps = {
    mobileSideBarOpen,
    toggleMobileSideMenu,
    setMobileSideBarOpen,
  };

  return (
    <>
      {loginCheck?.isLoggedIn ? (
        <>
          <Sidebar {...sideBarProps} />
          <Box
            sx={{
              marginLeft: {
                sx: "none",
                md: collapsed ? "80px" : "180px",
              },
              transition: "margin-left 0.2s ease-out",
            }}
          >
            {/* <NavbarDasboard {...navbarDashboardProps} /> */}
            {!isLoading && children}
          </Box>
        </>
      ) : (
        <Box sx={{bgcolor:"#fff"}}>
          {!isLoading &&
            <Box>
              {!pathname.includes("auth") && <Image
                src="/leftTop.png"   // local image in /public folder
                alt="Vercel Logo"
                width={500}
                height={500}
                style={{
                  position: "fixed",
                  left: 0,
                  right: 0,
                  zIndex: 1,

                }}
                onClick={() => { router.push("/home") }}
              />}
              {!pathname.includes("auth") && <NavbarLandingPage />}
              {children}
              {!pathname.includes("auth") && <>
                {pathname.includes("product") && <WhyTeamsLoveIt />}
                <BookDemo />
                <Footer />
              </>}
            </Box>
          }
        </Box>
      )}
    </>
  );
};

export default Main;


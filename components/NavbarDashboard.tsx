"use client";
import { useState } from "react";
import styles from "../styles/navbar.module.css";
import {
  Paper,
  IconButton,
  InputBase,
  Typography,
  Box,
  Drawer,
} from "@mui/material";
import { motion } from "framer-motion";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { usePathname, useRouter } from "next/navigation";

interface NavbarDasboardType {
  toggleMobileSideMenu: () => void;
}

export default function NavbarDasboard(props: NavbarDasboardType) {
  const user = useSelector((state: RootState) => state.loginState.user);
  const { toggleMobileSideMenu } = props;
  const router = useRouter();
  const pathname = usePathname();

  const collapsed = useSelector((state: RootState) => state.collapse.collapse);

  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <Box
      className={styles.navbar}
      sx={{
        width: {
          xs: "100%",
          md: collapsed ? "calc(100% - 80px)" : "calc(100% - 250px)",
        },
      }}
    >
      {/* Mobile SiderBar Menu Button */}
      <IconButton
        sx={{ display: { xs: "block", md: "none" } }}
        onClick={toggleMobileSideMenu}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M4.83582 12L11.0429 18.2071L12.4571 16.7929L7.66424 12L12.4571 7.20712L11.0429 5.79291L4.83582 12ZM10.4857 12L16.6928 18.2071L18.107 16.7929L13.3141 12L18.107 7.20712L16.6928 5.79291L10.4857 12Z"
            fill="black"
          />
        </svg>
      </IconButton>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          width: { xs: "250px", md: "100%" },
          justifyContent: "space-between",
          p: 1,
        }}
      >
        {/* Search Bar */}
        <Paper
          component="form"
          sx={{
            p: "2px 4px",
            display: "flex",
            alignItems: "center",
            width: { xs: "auto", sm: "250px" },
            height: "36px",
            border: "1px solid #c1c1c1",
            boxShadow: "none",
            borderRadius: "4px",
            background: "transparent",
          }}
        >
          <IconButton aria-label="menu">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
            >
              <path
                d="M8.25 1.5C11.976 1.5 15 4.524 15 8.25C15 11.976 11.976 15 8.25 15C4.524 15 1.5 11.976 1.5 8.25C1.5 4.524 4.524 1.5 8.25 1.5ZM8.25 13.5C11.1506 13.5 13.5 11.1506 13.5 8.25C13.5 5.34938 11.1506 3 8.25 3C5.34938 3 3 5.34938 3 8.25C3 11.1506 5.34938 13.5 8.25 13.5ZM14.614 13.5533L16.7353 15.6746L15.6746 16.7353L13.5533 14.614L14.614 13.5533Z"
                fill="black"
              />
            </svg>
          </IconButton>
          <InputBase
            sx={{ ml: 1, flex: 1 }}
            //value={searchInput}
            placeholder={"Search Tables"}
            //onChange={onSearchChange}
            // endAdornment={
            //   searchInput && (
            //     <InputAdornment position="end">
            //       <IconButton onClick={handleClear}>
            //         <CloseIcon />
            //       </IconButton>
            //     </InputAdornment>
            //   )
            // }
          />
        </Paper>

        <Box sx={{ display: { xs: "none", md: "flex" }, alignItems: "center" }}>
          <Box
            sx={{ display: "flex", alignItems: "center", cursor: "pointer" }}
            key={0}
            component={motion.div}
            initial={{
              filter: "brightness(1) drop-shadow(0 0 0px transparent)",
            }}
            whileHover={{
              filter: "brightness(1.5) drop-shadow(0 0 10px #00bfff)",
            }}
            animate={{
              filter: "brightness(1) drop-shadow(0 0 0px transparent)",
            }} // Reset on hover end
            transition={{ duration: 0.3 }}
            onClick={() => {
              if (user?.email) {
                router.push(`/${encodeURIComponent(user?.email)}/conversation`);
              }
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              style={{ marginRight: "8px" }}
            >
              <path
                d="M15.535 6.09608L15.3501 6.52034C15.2148 6.83094 14.7852 6.83094 14.6498 6.52034L14.465 6.09608C14.1353 5.3396 13.5416 4.73731 12.8008 4.40781L12.231 4.15442C11.923 4.0174 11.923 3.56911 12.231 3.43209L12.7689 3.19286C13.5288 2.85488 14.1332 2.2303 14.4571 1.44812L14.647 0.989648C14.7794 0.670117 15.2206 0.670117 15.353 0.989648L15.5429 1.44812C15.8669 2.2303 16.4712 2.85488 17.2311 3.19286L17.7689 3.43209C18.077 3.56911 18.077 4.0174 17.7689 4.15442L17.1992 4.40781C16.4584 4.73731 15.8647 5.3396 15.535 6.09608ZM7.5 2.25H10.5V3.75H7.5C5.01472 3.75 3 5.76472 3 8.25C3 10.9575 4.84656 12.7242 9 14.6098V12.75H10.5C12.9853 12.75 15 10.7353 15 8.25H16.5C16.5 11.5637 13.8137 14.25 10.5 14.25V16.875C6.75 15.375 1.5 13.125 1.5 8.25C1.5 4.93629 4.18629 2.25 7.5 2.25Z"
                fill={pathname?.includes("conversation") ? "blue" : "#1E1E1E"}
              />
            </svg>

            <Typography
              sx={{
                color: pathname?.includes("conversation") ? "blue" : "black",
              }}
            >
              Conversation AI
            </Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              margin: "0 28px",
              cursor: "pointer",
            }}
            key={1}
            onClick={() => {
              if (user?.email) {
                router.push(
                  `/${encodeURIComponent(user?.email)}/orchestration`
                );
              }
            }}
            component={motion.div}
            initial={{
              filter: "brightness(1) drop-shadow(0 0 0px transparent)",
            }}
            whileHover={{
              filter: "brightness(1.5) drop-shadow(0 0 10px #00bfff)",
            }}
            animate={{
              filter: "brightness(1) drop-shadow(0 0 0px transparent)",
            }} // Reset on hover end
            transition={{ duration: 0.3 }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              style={{ marginRight: "8px" }}
            >
              <path
                d="M15.75 7.125V9.375C15.75 11.239 12.728 12.75 9 12.75C5.27208 12.75 2.25 11.239 2.25 9.375V7.125C2.25 8.98898 5.27208 10.5 9 10.5C12.728 10.5 15.75 8.98898 15.75 7.125ZM2.25 10.875C2.25 12.739 5.27208 14.25 9 14.25C12.728 14.25 15.75 12.739 15.75 10.875V13.125C15.75 14.989 12.728 16.5 9 16.5C5.27208 16.5 2.25 14.989 2.25 13.125V10.875ZM9 9C5.27208 9 2.25 7.48896 2.25 5.625C2.25 3.76104 5.27208 2.25 9 2.25C12.728 2.25 15.75 3.76104 15.75 5.625C15.75 7.48896 12.728 9 9 9Z"
                fill={pathname?.includes("orchestration") ? "blue" : "#1E1E1E"}
              />
            </svg>
            <Typography
              sx={{
                color: pathname?.includes("orchestration") ? "blue" : "black",
              }}
            >
              Orchestration
            </Typography>
          </Box>

          <Box
            sx={{ display: "flex", alignItems: "center", cursor: "pointer" }}
            key={2}
            component={motion.div}
            onClick={() => {
              if (user?.email) {
                router.push(`/${encodeURIComponent(user?.email)}/dashboard`);
              }
            }}
            initial={{
              filter: "brightness(1) drop-shadow(0 0 0px transparent)",
            }}
            whileHover={{
              filter: "brightness(1.5) drop-shadow(0 0 10px #00bfff)",
            }}
            animate={{
              filter: "brightness(1) drop-shadow(0 0 0px transparent)",
            }} // Reset on hover end
            transition={{ duration: 0.3 }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              style={{ marginRight: "8px" }}
            >
              <path
                d="M14 21C13.4477 21 13 20.5523 13 20V12C13 11.4477 13.4477 11 14 11H20C20.5523 11 21 11.4477 21 12V20C21 20.5523 20.5523 21 20 21H14ZM4 13C3.44772 13 3 12.5523 3 12V4C3 3.44772 3.44772 3 4 3H10C10.5523 3 11 3.44772 11 4V12C11 12.5523 10.5523 13 10 13H4ZM9 11V5H5V11H9ZM4 21C3.44772 21 3 20.5523 3 20V16C3 15.4477 3.44772 15 4 15H10C10.5523 15 11 15.4477 11 16V20C11 20.5523 10.5523 21 10 21H4ZM5 19H9V17H5V19ZM15 19H19V13H15V19ZM13 4C13 3.44772 13.4477 3 14 3H20C20.5523 3 21 3.44772 21 4V8C21 8.55228 20.5523 9 20 9H14C13.4477 9 13 8.55228 13 8V4ZM15 5V7H19V5H15Z"
                fill={pathname?.includes("dashboard") ? "blue" : "black"}
              />
            </svg>

            <Typography
              sx={{
                color: pathname?.includes("dashboard") ? "blue" : "black",
              }}
            >
              Dashboard
            </Typography>
          </Box>
        </Box>

        <Box sx={{ display: { xs: "none", md: "flex", alignItems: "center" } }}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="21"
            viewBox="0 0 20 21"
            fill="none"
            style={{ marginRight: "24px" }}
          >
            <path
              d="M18 15H20V17H0V15H2V8C2 3.58172 5.58172 0 10 0C14.4183 0 18 3.58172 18 8V15ZM16 15V8C16 4.68629 13.3137 2 10 2C6.68629 2 4 4.68629 4 8V15H16ZM7 19H13V21H7V19Z"
              fill="black"
            />
          </svg>
          <Box
            sx={{ display: "flex", alignItems: "center", cursor: "pointer" }}
            onClick={() => {
              if (user?.email) {
                router.push(`/${encodeURIComponent(user?.email)}/user`);
              }
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="38"
              height="38"
              viewBox="0 0 38 38"
              fill="none"
              style={{ marginRight: "8px" }}
            >
              <circle cx="19" cy="19" r="19" fill="#D9D9D9" />
            </svg>
            <Typography>
              {user?.firstName} {user?.lastName}{" "}
            </Typography>
          </Box>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="15"
            height="15"
            viewBox="0 0 15 15"
            fill="none"
          >
            <path
              d="M7.4999 8.23213L10.5935 5.13855L11.4774 6.02243L7.4999 9.99994L3.52246 6.02243L4.40634 5.13855L7.4999 8.23213Z"
              fill="black"
            />
          </svg>
        </Box>
      </Box>

      {/* Mobile Menu Button */}
      <IconButton
        sx={{ display: { xs: "block", md: "none" } }}
        onClick={toggleMobileMenu}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4 6H20M4 12H20M4 18H20"
            stroke="black"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </IconButton>

      {/* Mobile Drawer */}
      <Drawer anchor="right" open={mobileOpen} onClose={toggleMobileMenu}>
        <Box
          component={motion.div}
          initial={{ x: 300, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 300, opacity: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 15 }}
          sx={{
            width: 280,
            height: "200px",
            backdropFilter: "blur(15px)", // Blur effect
            padding: "1.5rem",
            //borderLeft: "1px solid #667eea", // Same blue glow effect
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <Box
            sx={{ display: "flex", alignItems: "center", cursor: "pointer" }}
            key={0}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              style={{ marginRight: "8px" }}
            >
              <path
                d="M15.535 6.09608L15.3501 6.52034C15.2148 6.83094 14.7852 6.83094 14.6498 6.52034L14.465 6.09608C14.1353 5.3396 13.5416 4.73731 12.8008 4.40781L12.231 4.15442C11.923 4.0174 11.923 3.56911 12.231 3.43209L12.7689 3.19286C13.5288 2.85488 14.1332 2.2303 14.4571 1.44812L14.647 0.989648C14.7794 0.670117 15.2206 0.670117 15.353 0.989648L15.5429 1.44812C15.8669 2.2303 16.4712 2.85488 17.2311 3.19286L17.7689 3.43209C18.077 3.56911 18.077 4.0174 17.7689 4.15442L17.1992 4.40781C16.4584 4.73731 15.8647 5.3396 15.535 6.09608ZM7.5 2.25H10.5V3.75H7.5C5.01472 3.75 3 5.76472 3 8.25C3 10.9575 4.84656 12.7242 9 14.6098V12.75H10.5C12.9853 12.75 15 10.7353 15 8.25H16.5C16.5 11.5637 13.8137 14.25 10.5 14.25V16.875C6.75 15.375 1.5 13.125 1.5 8.25C1.5 4.93629 4.18629 2.25 7.5 2.25Z"
                fill="#1E1E1E"
              />
            </svg>
            <Typography>Conversation AI</Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              margin: "0 28px",
              cursor: "pointer",
            }}
            key={1}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              style={{ marginRight: "8px" }}
            >
              <path
                d="M15.75 7.125V9.375C15.75 11.239 12.728 12.75 9 12.75C5.27208 12.75 2.25 11.239 2.25 9.375V7.125C2.25 8.98898 5.27208 10.5 9 10.5C12.728 10.5 15.75 8.98898 15.75 7.125ZM2.25 10.875C2.25 12.739 5.27208 14.25 9 14.25C12.728 14.25 15.75 12.739 15.75 10.875V13.125C15.75 14.989 12.728 16.5 9 16.5C5.27208 16.5 2.25 14.989 2.25 13.125V10.875ZM9 9C5.27208 9 2.25 7.48896 2.25 5.625C2.25 3.76104 5.27208 2.25 9 2.25C12.728 2.25 15.75 3.76104 15.75 5.625C15.75 7.48896 12.728 9 9 9Z"
                fill="#1E1E1E"
              />
            </svg>
            <Typography>Orchestration</Typography>
          </Box>

          <Box
            sx={{ display: "flex", alignItems: "center", cursor: "pointer" }}
            key={2}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              style={{ marginRight: "8px" }}
            >
              <path
                d="M5 3V19H21V21H3V3H5ZM19.9393 5.93934L22.0607 8.06066L16 14.1213L13 11.121L9.06066 15.0607L6.93934 12.9393L13 6.87868L16 9.879L19.9393 5.93934Z"
                fill="#1E1E1E"
              />
            </svg>
            <Typography>Insights</Typography>
          </Box>
        </Box>
      </Drawer>
    </Box>
  );
}

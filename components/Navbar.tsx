import styles from "../styles/navbar.module.css";
import {
  Typography,
  Box,
  Button,
  Link,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import { motion } from "framer-motion";
import Image from "next/image";
import { memo, useState } from "react";
import MenuIcon from "@mui/icons-material/Menu";
import useMediaQuery from "@mui/material/useMediaQuery";
import NextLink from "next/link";

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isMobile = useMediaQuery("(max-width: 768px)");

  const toggleDrawer = (open: boolean) => () => {
    setMobileOpen(open);
  };

  const navItems = ["Services", "Product", "About Us"];

  return (
    <header className={styles.navbar} style={{ width: "100%" }}>
      <Link href="/" component={NextLink} prefetch={true}>
        <motion.div
          whileHover={{ scale: 1.1, color: "#1976D2" }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <motion.div
            initial={{ x: -75, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.5, ease: "easeOut" }}
          >
            <Image
              src="/logo.jpg"
              alt="Logo"
              height={45}
              width={45}
              className={styles.logo}
            />
          </motion.div>
        </motion.div>
      </Link>

      {!isMobile && (
        <Box className={styles.navLinks}>
          {navItems.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.1, color: "#1976D2" }}
            >
              <Typography sx={{ cursor: "pointer" }}>{item}</Typography>
            </motion.div>
          ))}
        </Box>
      )}

      {isMobile && (
        <IconButton
          sx={{ display: { xs: "block", md: "none" } }}
          onClick={toggleDrawer(true)}
        >
          <MenuIcon fontSize="large" />
        </IconButton>
      )}

      {/* Mobile Drawer */}
      <Drawer anchor="right" open={mobileOpen} onClose={toggleDrawer(false)}>
        <Box
          component={motion.div}
          initial={{ x: 300, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 300, opacity: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 15 }}
          sx={{
            width: 280,
            height: "100vh",
            background: "radial-gradient(circle, #182848, #0A0F24)", // Same as login card
            backdropFilter: "blur(15px)", // Blur effect
            color: "white",
            padding: "1.5rem",
            //borderLeft: "1px solid #667eea", // Same blue glow effect
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {/* Navigation Links */}
          <List>
            {navItems.map((item, index) => (
              <ListItem
                key={index}
                onClick={toggleDrawer(false)}
                component={motion.div}
                whileHover={{
                  scale: 1.05,
                  backgroundColor: "rgba(255,255,255,0.2)",
                }}
                transition={{ duration: 0.3 }}
                sx={{
                  padding: "12px 16px",
                  textAlign: "center",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontSize: "18px",
                  fontWeight: "500",
                }}
              >
                <ListItemText primary={item} />
              </ListItem>
            ))}
          </List>

          {/* Auth Buttons */}
          <Box sx={{ textAlign: "center" }}>
            <Link href="/auth/login" component={NextLink} prefetch={true}>
              <Button
                component={motion.button}
                whileHover={{
                  scale: 1.1,
                  boxShadow: "0px 4px 10px rgba(0, 223, 252, 0.5)",
                }}
                whileTap={{ scale: 0.95 }}
                variant="outlined"
                sx={{
                  width: "100%",
                  color: "#00DFFC",
                  borderColor: "#00DFFC",
                  fontWeight: "bold",
                  textTransform: "uppercase",
                  mb: 1,
                }}
              >
                Log In
              </Button>
            </Link>
            <Link href="/auth/register" component={NextLink} prefetch={true}>
              <Button
                component={motion.button}
                whileHover={{
                  scale: 1.1,
                  boxShadow: "0px 4px 15px rgba(0, 223, 252, 0.7)",
                }}
                whileTap={{ scale: 0.95 }}
                variant="contained"
                sx={{
                  width: "100%",
                  bgcolor: "#00DFFC",
                  color: "#0A0F24",
                  fontWeight: "bold",
                  textTransform: "uppercase",
                }}
              >
                Get Started
              </Button>
            </Link>
          </Box>
        </Box>
      </Drawer>

      {!isMobile && (
        <Box className={styles.navButtons}>
          <Link href="/auth/login" component={NextLink} prefetch={true}>
            <Button variant="outlined" className={styles.capitalise}>
              Log In
            </Button>
          </Link>
          <Link href="/auth/register" component={NextLink} prefetch={true}>
            <Button variant="outlined" className={styles.capitalise}>
              Get Started
            </Button>
          </Link>
        </Box>
      )}
    </header>
  );
}

export default memo(Navbar);

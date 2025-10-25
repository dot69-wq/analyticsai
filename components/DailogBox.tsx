"use client";
import * as React from "react";
import {
  Box,
  Button,
  Dialog,
  // DialogActions,
  // DialogTitle,
  Typography,
  useTheme,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { handleDialogClose, handleExecute } from "@/store/slices/dialogSlice";

export default function AlertDialog() {
  const dispatch = useDispatch();
  const { open, message, data } = useSelector((state: RootState) => state.dialog);
  const theme = useTheme();
  const isDarkMode = theme.palette.mode === "dark";

  return (
    <Dialog
      open={open}
      onClose={() => dispatch(handleDialogClose())}
      aria-labelledby="alert-dialog-title"
      PaperProps={{
        sx: {
          backgroundColor: isDarkMode ? "#313131" : "#fff",
          color: isDarkMode ? "#fff" : "#000",
          borderRadius: "10px",
          //boxShadow: isDarkMode ? "none" : "rgba(0, 0, 0, 0.2) 0px 8px 24px",
          p: 4.5,
          boxShadow: "none !important", // Add !important to override any inline styles
          backgroundImage: "none !important",// This will remove the overlay
          minWidth: 485,
          height: 264

        },
      }}
    >

      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 2 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <svg width="16" height="18" viewBox="0 0 16 18" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3.04141 17.117C2.57191 17.117 2.17033 16.9498 1.83668 16.6155C1.50303 16.2811 1.33586 15.8803 1.33515 15.4129V2.3351H0.807229C0.657299 2.3351 0.532004 2.28442 0.431347 2.18306C0.330689 2.0817 0.280008 1.95605 0.279304 1.80612C0.2786 1.65619 0.329281 1.5309 0.431347 1.43024C0.533412 1.32958 0.658706 1.27925 0.807229 1.27925H4.50271C4.50271 1.06104 4.58365 0.87099 4.74555 0.709093C4.90745 0.547196 5.0975 0.466248 5.31571 0.466248H10.0248C10.243 0.466248 10.4331 0.547196 10.595 0.709093C10.7569 0.87099 10.8378 1.06104 10.8378 1.27925H14.5333C14.6832 1.27925 14.8085 1.32993 14.9092 1.43129C15.0098 1.53266 15.0605 1.6583 15.0612 1.80823C15.0619 1.95816 15.0112 2.08346 14.9092 2.18412C14.8071 2.28477 14.6818 2.3351 14.5333 2.3351H14.0054V15.4118C14.0054 15.8806 13.8382 16.2818 13.5038 16.6155C13.1695 16.9491 12.7683 17.1163 12.3002 17.117H3.04141ZM12.9495 2.3351H2.39101V15.4118C2.39101 15.6012 2.45189 15.7567 2.57367 15.8785C2.69544 16.0003 2.85136 16.0612 3.04141 16.0612H12.3002C12.4895 16.0612 12.6451 16.0003 12.7668 15.8785C12.8886 15.7567 12.9495 15.6012 12.9495 15.4118V2.3351ZM5.88376 13.9495C6.03369 13.9495 6.15933 13.8988 6.2607 13.7974C6.36206 13.6961 6.41239 13.5708 6.41168 13.4215V4.97473C6.41168 4.8248 6.361 4.6995 6.25964 4.59885C6.15828 4.49819 6.03263 4.44751 5.8827 4.4468C5.73277 4.4461 5.60748 4.49678 5.50682 4.59885C5.40616 4.70091 5.35583 4.82621 5.35583 4.97473V13.4215C5.35583 13.5715 5.40651 13.6968 5.50787 13.7974C5.60924 13.8988 5.73453 13.9495 5.88376 13.9495ZM9.45781 13.9495C9.60774 13.9495 9.73304 13.8988 9.83369 13.7974C9.93435 13.6961 9.98468 13.5708 9.98468 13.4215V4.97473C9.98468 4.8248 9.934 4.6995 9.83264 4.59885C9.73128 4.49748 9.60598 4.4468 9.45676 4.4468C9.30682 4.4468 9.18118 4.49748 9.07982 4.59885C8.97846 4.70021 8.92813 4.8255 8.92883 4.97473V13.4215C8.92883 13.5715 8.97951 13.6968 9.08087 13.7974C9.18223 13.8981 9.30788 13.9488 9.45781 13.9495Z" fill="white" />
          </svg>
          <Typography sx={{
            fontWeight: 700,
            fontSize: "16.78px"

          }}>

            Delete API Key?
          </Typography>
        </Box>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg"
          onClick={() => dispatch(handleDialogClose())}
          style={{ cursor: "pointer" }}
        >
          <path d="M0.757308 13.3305L0.00976562 12.583L5.92253 6.67019L0.00976562 0.75743L0.757308 0.0098877L6.67007 5.92265L12.5828 0.0098877L13.3304 0.75743L7.41761 6.67019L13.3304 12.583L12.5828 13.3305L6.67007 7.41773L0.757308 13.3305Z" fill="white" />
        </svg>

      </Box>

      <Box sx={{ mb: 2 }}>
        <Typography sx={{
          fontWeight: 700,
          fontSize: "13px"

        }}>
          {message}
        </Typography>
        <Typography sx={{
          color: "#C2C2C2", fontWeight: 400,
          fontSize: "12px"
        }}>
          This action cannot be undone.
        </Typography>
      </Box>

      <Box sx={{
        borderRadius: "3px",
        background: "#FFFFFF0A",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: "42px",
        px: 2,
        mb: 3,
        gap: 4,

      }}>
        <Typography sx={{
          fontWeight: 700,
          fontSize: "12px",
          color: '#C2C2C2'
        }}>
          Provider: <span style={{ fontWeight: 400, }}>{data?.provider}</span>
        </Typography>
        <Typography sx={{
          fontWeight: 700,
          fontSize: "12px",
          color: '#C2C2C2'
        }}>
          Environment: <span style={{ fontWeight: 400, }}>{data?.environment}</span>
        </Typography>
        <Typography sx={{
          fontWeight: 700,
          fontSize: "12px",
          color: '#C2C2C2'
        }}>
          Api Key Status: <span style={{ fontWeight: 400, }}>{data?.is_active ? 'Active' : 'Inactive'}</span>
        </Typography>
      </Box>

      <Box>

        <Button
          onClick={async () => {
            dispatch(handleExecute());
            dispatch(handleDialogClose());
          }}
          sx={{
            color: isDarkMode ? "#F5F5F5" : "#1976d2",
            width: 97,
            height: 31,
            borderRadius: "3px",
            fontWeight: 500,
            fontSize: "12px",
            textAlign: "center",
            textTransform: "capitalize",
            bgcolor: "#FF6A55"
          }}
        >
          Delete Key
        </Button>

        <Button
          onClick={() => dispatch(handleDialogClose())}
          sx={{
            color: isDarkMode ? "#F5F5F5" : "#1976d2",
            width: 97,
            height: 31,
            borderRadius: "3px",
            fontWeight: 500,
            fontSize: "12px",
            textAlign: "center",
            textTransform: "capitalize",
            bgcolor: "#3C3C3C",
            ml: 2
          }}
        >
          Cancel
        </Button>

      </Box>

    </Dialog >
  );
}

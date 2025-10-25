import React, { useRef, useState } from "react";
import { Box, useTheme } from "@mui/material";
// import { Delete, Edit } from "@mui/icons-material";
import MetadataLogs from "../MetaDataLogs";
import SecurityRequirements from "../SecurityRequirements";
import { ValueTypes } from "../Connections";
import { ResizableComponent } from "./MainComponent";
// import { handleDialogOpen } from "@/store/slices/dialogSlice";

const ConnectionsPage: React.FC<ValueTypes> = (props) => {
  const theme = useTheme();

  const contentRef = useRef<HTMLDivElement>(null);
  const [isResizing, setIsResizing] = useState<"right" | "bottom" | null>(null);
  const [width, setWidth] = useState<number | null>(null); // Track width in state

  const handleResizeRight = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setIsResizing("right");

    if (!contentRef.current) return;

    const startX = e.clientX;
    const startWidth = contentRef.current.offsetWidth;
    const minWidth = 300;
    const maxWidth = window.innerWidth - 100; // Leave some space for the other component

    const onMouseMove = (moveEvent: MouseEvent) => {
      if (!contentRef.current) return;
      const newWidth = startWidth + (moveEvent.clientX - startX);
      const clampedWidth = Math.max(minWidth, Math.min(maxWidth, newWidth));
      contentRef.current.style.width = `${clampedWidth}px`;
      setWidth(clampedWidth); // Update state
    };

    const onMouseUp = () => {
      setIsResizing(null);
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseup", onMouseUp);
    };

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);
  };

  return (


    <Box sx={{ bgcolor: theme.palette.background.default, minHeight: "100vh" }}>
      <Box
        sx={{
          display: "flex",
          backgroundColor: theme.palette.background.default,
          overflow: "hidden"
        }}
      >
        <Box
          sx={{
            width: width ? `${width}px` : "100%", // Use state width if set, otherwise 50%
            transition: isResizing ? "none" : "all 0.2s ease",
            position: "relative",
            minWidth: 550,
            maxWidth: "90%",
            height: "100%",
          }}
          ref={contentRef}
        >
          <ResizableComponent {...props} />
          <MetadataLogs />
          {/* Right resize handle */}
          <Box
            component="button"
            sx={{
              position: "absolute",
              // width: "12px",
              height: "100%",
              cursor: "ew-resize",
              background: "transparent",
              border: "none",
              top: 0,
              right: "-0.25rem",
              zIndex: 10,
              "&:hover": {
                backgroundColor: "rgba(0, 0, 0, 0.05)",
              },
              "&:active": {
                backgroundColor: "rgba(0, 0, 0, 0.1)",
              },
            }}
            onMouseDown={handleResizeRight}
          >
            <svg width="7" height="16" viewBox="0 0 7 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3.38423 11.635V4.385L6.86523 8L3.38423 11.635ZM1.00023 16H0.000234604V0H1.00023V16Z" fill="#A3A3A3" />
            </svg>

          </Box>
        </Box>

        <SecurityRequirements />

      </Box>
    </Box>

  );
};

export default ConnectionsPage;

import React from "react";
import { Box, Typography, TextField, Avatar, Button } from "@mui/material";

import {
  Person as PersonIcon,
  CloudUpload as CloudUploadIcon,
} from "@mui/icons-material";

const ProfilePage: React.FC = () => {
  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h6" fontWeight="medium" gutterBottom>
        Profile
      </Typography>
      <Typography variant="body2" color="text.secondary" gutterBottom>
        This information will be displayed publicly so be careful what you
        share.
      </Typography>

      <Box sx={{ mt: 3, display: "grid", gap: 3 }}>
        <Box sx={{ gridColumn: { xs: "1 / -1", sm: "span 4" } }}>
          <Typography variant="body2" fontWeight="medium" gutterBottom>
            Username
          </Typography>
          <Box
            sx={{
              mt: 1,
              display: "flex",
              alignItems: "center",
              border: "1px solid",
              borderColor: "divider",
              borderRadius: "4px",
              pl: 1,
              "&:focus-within": {
                borderColor: "primary.main",
                borderWidth: "2px",
              },
            }}
          >
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ flexShrink: 0 }}
            >
              workcation.com/
            </Typography>
            <TextField
              fullWidth
              placeholder="janesmith"
              variant="standard"
              InputProps={{
                disableUnderline: true,
                sx: { pl: 1, py: "4px" },
              }}
              sx={{ flexGrow: 1 }}
            />
          </Box>
        </Box>

        <Box sx={{ gridColumn: "1 / -1" }}>
          <Typography variant="body2" fontWeight="medium" gutterBottom>
            About
          </Typography>
          <TextField
            fullWidth
            multiline
            rows={3}
            placeholder="Write a few sentences about yourself."
            sx={{
              mt: 1,
              "& .MuiOutlinedInput-root": {
                "&.Mui-focused fieldset": {
                  borderWidth: "2px",
                },
              },
            }}
          />
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Write a few sentences about yourself.
          </Typography>
        </Box>

        <Box sx={{ gridColumn: "1 / -1" }}>
          <Typography variant="body2" fontWeight="medium" gutterBottom>
            Photo
          </Typography>
          <Box sx={{ mt: 1, display: "flex", alignItems: "center", gap: 2 }}>
            <Avatar sx={{ width: 48, height: 48, bgcolor: "grey.300" }}>
              <PersonIcon fontSize="large" />
            </Avatar>
            <Button
              variant="outlined"
              size="small"
              sx={{
                textTransform: "none",
                fontWeight: "medium",
                borderColor: "divider",
                color: "text.primary",
                "&:hover": {
                  backgroundColor: "action.hover",
                  borderColor: "divider",
                },
              }}
            >
              Change
            </Button>
          </Box>
        </Box>

        <Box sx={{ gridColumn: "1 / -1" }}>
          <Typography variant="body2" fontWeight="medium" gutterBottom>
            Cover photo
          </Typography>
          <Box
            sx={{
              mt: 1,
              display: "flex",
              justifyContent: "center",
              border: "1px dashed",
              borderColor: "divider",
              borderRadius: "6px",
              px: 3,
              py: 5,
            }}
          >
            <Box sx={{ textAlign: "center" }}>
              <CloudUploadIcon sx={{ fontSize: 48, color: "grey.300" }} />
              <Box
                sx={{
                  mt: 2,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Button
                  component="label"
                  variant="text"
                  size="small"
                  sx={{
                    textTransform: "none",
                    fontWeight: "medium",
                    color: "primary.main",
                    p: 0,
                    "&:hover": {
                      color: "primary.dark",
                      backgroundColor: "transparent",
                    },
                  }}
                >
                  Upload a file
                  <input type="file" hidden />
                </Button>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ ml: 1 }}
                >
                  or drag and drop
                </Typography>
              </Box>
              <Typography variant="caption" color="text.secondary">
                PNG, JPG, GIF up to 10MB
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default ProfilePage;

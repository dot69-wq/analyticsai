import React from "react";
import {
  Box,
  Typography,
  TextField,
  MenuItem,
  FormControl,
  Select,
} from "@mui/material";
import { KeyboardArrowDown as KeyboardArrowDownIcon } from "@mui/icons-material";

const PersonalInfoPage: React.FC = () => {
  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h6" fontWeight="medium" gutterBottom>
        Personal Information
      </Typography>
      <Typography variant="body2" color="text.secondary" gutterBottom>
        Use a permanent address where you can receive mail.
      </Typography>

      <Box
        sx={{
          mt: 3,
          display: "grid",
          gap: 3,
          gridTemplateColumns: { sm: "repeat(6, 1fr)" },
        }}
      >
        <Box sx={{ gridColumn: { xs: "1 / -1", sm: "span 3" } }}>
          <Typography variant="body2" fontWeight="medium" gutterBottom>
            First name
          </Typography>
          <TextField
            fullWidth
            size="small"
            sx={{
              mt: 1,
              "& .MuiOutlinedInput-root": {
                "&.Mui-focused fieldset": {
                  borderWidth: "2px",
                },
              },
            }}
          />
        </Box>

        <Box sx={{ gridColumn: { xs: "1 / -1", sm: "span 3" } }}>
          <Typography variant="body2" fontWeight="medium" gutterBottom>
            Last name
          </Typography>
          <TextField
            fullWidth
            size="small"
            sx={{
              mt: 1,
              "& .MuiOutlinedInput-root": {
                "&.Mui-focused fieldset": {
                  borderWidth: "2px",
                },
              },
            }}
          />
        </Box>

        <Box sx={{ gridColumn: { xs: "1 / -1", sm: "span 4" } }}>
          <Typography variant="body2" fontWeight="medium" gutterBottom>
            Email address
          </Typography>
          <TextField
            fullWidth
            size="small"
            type="email"
            sx={{
              mt: 1,
              "& .MuiOutlinedInput-root": {
                "&.Mui-focused fieldset": {
                  borderWidth: "2px",
                },
              },
            }}
          />
        </Box>

        <Box sx={{ gridColumn: { xs: "1 / -1", sm: "span 3" } }}>
          <Typography variant="body2" fontWeight="medium" gutterBottom>
            Country
          </Typography>
          <FormControl fullWidth size="small" sx={{ mt: 1 }}>
            <Select
              // value={country}
              // onChange={handleCountryChange}
              IconComponent={KeyboardArrowDownIcon}
              sx={{
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderWidth: "2px",
                },
              }}
            >
              <MenuItem value="United States">United States</MenuItem>
              <MenuItem value="Canada">Canada</MenuItem>
              <MenuItem value="Mexico">Mexico</MenuItem>
            </Select>
          </FormControl>
        </Box>

        <Box sx={{ gridColumn: "1 / -1" }}>
          <Typography variant="body2" fontWeight="medium" gutterBottom>
            Street address
          </Typography>
          <TextField
            fullWidth
            size="small"
            sx={{
              mt: 1,
              "& .MuiOutlinedInput-root": {
                "&.Mui-focused fieldset": {
                  borderWidth: "2px",
                },
              },
            }}
          />
        </Box>

        <Box sx={{ gridColumn: { xs: "1 / -1", sm: "span 2" } }}>
          <Typography variant="body2" fontWeight="medium" gutterBottom>
            City
          </Typography>
          <TextField
            fullWidth
            size="small"
            sx={{
              mt: 1,
              "& .MuiOutlinedInput-root": {
                "&.Mui-focused fieldset": {
                  borderWidth: "2px",
                },
              },
            }}
          />
        </Box>

        <Box sx={{ gridColumn: { xs: "1 / -1", sm: "span 2" } }}>
          <Typography variant="body2" fontWeight="medium" gutterBottom>
            State / Province
          </Typography>
          <TextField
            fullWidth
            size="small"
            sx={{
              mt: 1,
              "& .MuiOutlinedInput-root": {
                "&.Mui-focused fieldset": {
                  borderWidth: "2px",
                },
              },
            }}
          />
        </Box>

        <Box sx={{ gridColumn: { xs: "1 / -1", sm: "span 2" } }}>
          <Typography variant="body2" fontWeight="medium" gutterBottom>
            ZIP / Postal code
          </Typography>
          <TextField
            fullWidth
            size="small"
            sx={{
              mt: 1,
              "& .MuiOutlinedInput-root": {
                "&.Mui-focused fieldset": {
                  borderWidth: "2px",
                },
              },
            }}
          />
        </Box>
      </Box>
    </Box>
  );
};

export default PersonalInfoPage;

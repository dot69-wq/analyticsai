import { Box, useTheme } from "@mui/material";
import MainComponent from "./MainComponent";

const LLMConfig = () => {
  const theme = useTheme();
  return (
    <Box sx={{ bgcolor: theme.palette.background.default, minHeight: "100vh" }}>
      <Box
        sx={{
          display: "flex",
          backgroundColor: theme.palette.background.default,
          flexDirection: "column",
        }}
      >
        <MainComponent />
      </Box>
    </Box>
  );
};

export default LLMConfig;

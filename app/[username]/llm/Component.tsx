import { Box, useTheme } from "@mui/material";
import MetadataLogs from "../connection/MetaDataLogs";

import { ContentResizable } from "./MainComponent";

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
        <ContentResizable />
        <MetadataLogs />
      </Box>
    </Box>
  );
};

export default LLMConfig;

import React, { useState } from "react";
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Button,
  IconButton,
} from "@mui/material";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import { defaultType, resultDataType } from "./SqlEditor";
import HistoryIcon from "@mui/icons-material/History";

interface queryResultType {
  resultData: resultDataType;
  // setResultData: React.Dispatch<React.SetStateAction<resultData[]>>;
}

const historyData = [
  {
    status: "✔",
    duration: "261ms",
    start: "16.Feb.2018 11:18:46 AM",
    queryId: "b81c207",
    sql: "SELECT * FROM emp;",
  },
];

export default function QueryResults(props: queryResultType) {
  const { resultData } = props;

  const [isHistory, setIsHistory] = useState<boolean>(false);

  return (
    <Box sx={{ display: "flex" }}>
      {/* Results Section */}

      <Box sx={{ width: isHistory ? "80%" : "100%" }}>
        <Box
          display="flex"
          alignItems="center"
          justifyContent="space-between"
          p={1}
          borderBottom="1px solid #ddd"
        >
          <Typography variant="body1">Results</Typography>
          <Box display="flex" alignItems="center">
            <Typography variant="body2" sx={{ mx: 1 }}>
              261ms | 1.5KB bytes scanned | 5 rows
            </Typography>
            <IconButton>
              <FileDownloadIcon />
            </IconButton>
            <Button
              variant="outlined"
              size="small"
              startIcon={<ContentCopyIcon />}
            >
              Copy
            </Button>
            {!isHistory && (
              <HistoryIcon
                sx={{ cursor: "pointer", ml: 1 }}
                onClick={() => setIsHistory(true)}
              />
            )}
          </Box>
        </Box>

        <Box sx={{ overflowX: "auto" }}>
          <TableContainer component={Paper} sx={{ maxHeight: 200 }}>
            <Table size="small" stickyHeader>
              <TableHead>
                <TableRow>
                  {resultData?.key?.map((row: string, index: number) => (
                    <TableCell key={index}>{row}</TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {resultData?.data?.map((row: defaultType, index: number) => (
                  <TableRow key={index}>
                    {resultData?.key?.map((key: string, index: number) => (
                      <TableCell key={index + 1}>{row[key]}</TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      </Box>

      {/* History Section */}

      {isHistory && (
        <Box p={1} sx={{ width: "20%" }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography variant="body1" sx={{ mt: 1, ml: 1 }}>
              History
            </Typography>
            <HistoryIcon
              sx={{ cursor: "pointer", mt: 1 }}
              onClick={() => setIsHistory(false)}
            />
          </Box>
          <TableContainer component={Paper} sx={{ maxHeight: 200, mt: 2 }}>
            <Table size="small" stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {historyData.map((row, index) => (
                  <TableRow key={index}>
                    <TableCell>{row.status}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      )}
    </Box>
  );
}

"use client";
import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  useTheme,
  Skeleton,
} from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";
import { AxiosGet } from "@/api";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";

interface LogEntry {
  user: string;
  action: string;
  dp_type: string;
  timestamp: string;
}

const MetadataLogs = () => {
  const theme = useTheme();
  const isDarkMode = theme.palette.mode === "dark";
  const user = useSelector((state: RootState) => state.loginState.user);
  const [lastConnected, setLastConnected] = useState("");
  const [logs, setlogs] = useState<LogEntry[]>([]);
  const [filteredLogs, setFilteredLogs] = useState<LogEntry[]>([]);

  const [totalPages, setTotalPAges] = useState([0]);
  const [currentPage, setCurrentPage] = useState(1);

  const [isLoading, setIsLoading] = useState<boolean>(false);


  const getLasteConnectedData = async () => {
    // setIsLoading(true);
    try {
      const res = await AxiosGet({
        endPoint: `/${user?.org_id}/llm/last-connected`,
      });
      setLastConnected(res?.data?.last_connected);
      //setIsLoading(false);
    } catch (e) {
      console.log(`e`, e);
      //setIsLoading(false);
    }
  };

  const getLogsData = async () => {
    setIsLoading(true);
    try {
      const res = await AxiosGet({
        endPoint: `/${user?.org_id}/llm/logs`,
      });
      setlogs(res?.data);
      setIsLoading(false);
    } catch (e) {
      console.log(`e`, e);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getLasteConnectedData();
    getLogsData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (logs?.length) {
      const pageCount = logs?.length / 5 + (logs?.length % 5 ? 1 : 0);
      const pageCountArray = [];
      for (let i = 1; i <= pageCount; i++) {
        pageCountArray.push(i);
      }
      setTotalPAges(pageCountArray);
      setFilteredLogs(logs?.filter((_, index) => index < 5));
    }
  }, [logs])

  const onPageClick = (pageNumber: number) => {
    const filteredData = logs?.filter((_, index) => ((pageNumber - 1) * 5) <= index && (pageNumber * 5 > index));
    setFilteredLogs(filteredData);
    setCurrentPage(pageNumber)
  }

  const onNextPrev = (type: string) => {
    if (type === "prev") {
      if (currentPage !== 1) {
        const filteredData = logs?.filter((_, index) => (((currentPage - 1) - 1) * 5) <= index && ((currentPage - 1) * 5 > index));
        setFilteredLogs(filteredData);
        setCurrentPage((prev) => prev - 1);
      } else {
        return;
      }
    }

    if (type === "next") {
      if (currentPage !== totalPages?.length) {
        const filteredData = logs?.filter((_, index) => (((currentPage + 1) - 1) * 5) <= index && ((currentPage + 1) * 5 > index));
        setFilteredLogs(filteredData);
        setCurrentPage((prev) => prev + 1);
      } else {
        return;
      }
    }
  }

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  const rowVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.05,
        duration: 0.3,
        ease: "easeOut",
      },
    }),
    hover: {
      // scale: 1.005,
      transition: { duration: 0.2 },
    },
  };

  const iconVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { type: "spring", stiffness: 200, damping: 10 },
    },
    hover: { transition: { duration: 0.3 } },
  };

  return (
    <motion.div initial="hidden" animate="visible" variants={containerVariants}>
      <Box
        component={motion.div}
        variants={itemVariants}
        sx={{
          padding: { xs: 2, sm: 3 },
          bgcolor: isDarkMode ? "#262626" : "#ffffff",
          borderRadius: "16px",
          mt: { xs: 2.5, sm: 2.5 },
          mx: { xs: 1, sm: 2 },
          boxShadow: isDarkMode
            ? "none"
            : "rgba(100, 100, 111, 0.2) 0px 7px 29px 0px",
          width: { xs: "calc(100% - 16px)", sm: "calc(100% - 16px)" },

        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", sm: "center" },
            mb: 2,
            gap: { xs: 1, sm: 0 },
          }}
        >
          <Box sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, gap: { xs: 1, sm: 4 } }}>
            <Typography
              component={motion.span}
              variants={itemVariants}
              sx={{
                color: theme.palette.text.primary,
                fontWeight: 700,
                fontSize: { xs: "14px", sm: "16px" },


              }}
            >
              Metadata & Logs
            </Typography>
            <Typography
              component={motion.span}
              variants={itemVariants}
              variant="body2"
              sx={{
                display: "flex",
                alignItems: "center",
                color: theme.palette.text.secondary,
                fontSize: { xs: "12px", sm: "14px" },
              }}
            >
              <motion.svg
                variants={iconVariants}
                width="12"
                height="10"
                viewBox="0 0 12 10"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ marginRight: "8px" }}
              >
                <path
                  d="M12.0007 1.66668L4.00065 9.66669L0.333984 6.00002L1.27398 5.06002L4.00065 7.78002L11.0607 0.726685L12.0007 1.66668Z"
                  fill="#5FBE78"
                />
              </motion.svg>
              <span style={{
                fontWeight: 700,
                fontSize: '11px',
                marginRight: "4px"

              }}>Last Used:</span> <span style={{

                fontWeight: 400,
                fontSize: "11px",

              }}>{lastConnected}</span>
            </Typography>
          </Box>
          <Box display="flex" gap={1} sx={{ mt: { xs: 1, sm: 0 } }}>
            {/* Icons remain unchanged as per your request */}
          </Box>
        </Box>

        <TableContainer
          component={motion.div}
          variants={itemVariants}
          sx={{
            border: `0.5px solid ${theme.palette.divider}`,
            borderRadius: "8px",
            boxShadow: "none",
            overflowX: "auto",
            overflowY: "hidden",
            WebkitOverflowScrolling: "touch",
            "&::-webkit-scrollbar": {
              height: "6px",
            },
            "&::-webkit-scrollbar-thumb": {
              backgroundColor: theme.palette.action.hover,
              borderRadius: "3px",
            },
          }}
        >
          <Table
            size="small"
            sx={{
              borderCollapse: "collapse",
              minWidth: "600px" // Ensures table doesn't shrink below this width
            }}
          >
            <TableHead>
              <TableRow
                sx={{
                  backgroundColor: isDarkMode ? "transparent" : "#f0f0f0",
                }}
              >
                {["User", "Action", "DB Type", "Timestamp"].map((head) => (
                  <TableCell
                    key={head}
                    sx={{
                      color: theme.palette.text.primary,
                      fontWeight: 700,
                      fontSize: { xs: "11px", sm: "12px" },
                      borderBottom: `0.5px solid ${theme.palette.divider}`,
                      borderRight: `0.5px solid ${theme.palette.divider}`,
                      "&:last-child": {
                        borderRight: "none",
                      },
                      padding: { xs: "8px 12px", sm: "8px 24px" },
                      whiteSpace: "nowrap",
                    }}
                  >
                    <motion.div variants={itemVariants}>
                      {head}
                    </motion.div>
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            {/* <TableBody>
              <AnimatePresence>
                {filteredLogs.map((log, index) => (
                  <TableRow
                    component={motion.tr}
                    custom={index}
                    initial="hidden"
                    animate="visible"
                    whileHover="hover"
                    variants={rowVariants}
                    key={index}
                    sx={{
                      "&:last-child td": {
                        borderBottom: "none",
                      },
                      backgroundColor: isDarkMode ? "transparent" : "#ffffff",
                    }}
                  >
                    <TableCell
                      sx={{
                        color: theme.palette.text.secondary,
                        fontWeight: 400,
                        fontSize: { xs: "11px", sm: "12px" },
                        borderBottom: `0.5px solid ${theme.palette.divider}`,
                        borderRight: `0.5px solid ${theme.palette.divider}`,
                        "&:last-child": {
                          borderRight: "none",
                        },
                        padding: { xs: "6px 12px", sm: "6px 24px" },
                        whiteSpace: "nowrap",
                      }}
                    >
                      <motion.div>{log.user ?? "-"}</motion.div>
                    </TableCell>
                    <TableCell
                      sx={{
                        color: theme.palette.text.secondary,
                        fontWeight: 400,
                        fontSize: { xs: "11px", sm: "12px" },
                        borderBottom: `0.5px solid ${theme.palette.divider}`,
                        borderRight: `0.5px solid ${theme.palette.divider}`,
                        "&:last-child": {
                          borderRight: "none",
                        },
                        padding: { xs: "6px 12px", sm: "6px 24px" },
                        whiteSpace: "nowrap",
                      }}
                    >
                      <motion.div>{log.action ?? "-"}</motion.div>
                    </TableCell>
                    <TableCell
                      sx={{
                        color: theme.palette.text.secondary,
                        fontWeight: 400,
                        fontSize: { xs: "11px", sm: "12px" },
                        borderBottom: `0.5px solid ${theme.palette.divider}`,
                        borderRight: `0.5px solid ${theme.palette.divider}`,
                        "&:last-child": {
                          borderRight: "none",
                        },
                        padding: { xs: "6px 12px", sm: "6px 24px" },
                        whiteSpace: "nowrap",
                      }}
                    >
                      <motion.div>{log.dp_type ?? "-"}</motion.div>
                    </TableCell>
                    <TableCell
                      sx={{
                        color: theme.palette.text.secondary,
                        fontWeight: 400,
                        fontSize: { xs: "11px", sm: "12px" },
                        borderBottom: `0.5px solid ${theme.palette.divider}`,
                        borderRight: "none",
                        padding: { xs: "6px 12px", sm: "6px 24px" },
                        whiteSpace: "nowrap",
                      }}
                    >
                      <motion.div>{log.timestamp ?? "-"}</motion.div>
                    </TableCell>
                  </TableRow>
                ))}
              </AnimatePresence>
            </TableBody> */}
            <TableBody>
  <AnimatePresence>
    {isLoading ? (
      // Skeleton rows while loading
      Array.from(new Array(5)).map((_, index) => (
        <TableRow key={index}>
          {["User", "Action", "DB Type", "Timestamp"].map((col, i) => (
            <TableCell
              key={i}
              sx={{
                borderBottom: `0.5px solid ${theme.palette.divider}`,
                borderRight: i !== 3 ? `0.5px solid ${theme.palette.divider}` : "none",
                padding: { xs: "6px 12px", sm: "6px 24px" },
              }}
            >
              <Skeleton variant="text" width="100%" height={20} />
            </TableCell>
          ))}
        </TableRow>
      ))
    ) : (
      filteredLogs.map((log, index) => (
        <TableRow
          component={motion.tr}
          custom={index}
          initial="hidden"
          animate="visible"
          whileHover="hover"
          variants={rowVariants}
          key={index}
          sx={{
            "&:last-child td": { borderBottom: "none" },
            backgroundColor: isDarkMode ? "transparent" : "#ffffff",
          }}
        >
          <TableCell
            sx={{
              color: theme.palette.text.secondary,
              fontWeight: 400,
              fontSize: { xs: "11px", sm: "12px" },
              borderBottom: `0.5px solid ${theme.palette.divider}`,
              borderRight: `0.5px solid ${theme.palette.divider}`,
              "&:last-child": { borderRight: "none" },
              padding: { xs: "6px 12px", sm: "6px 24px" },
              whiteSpace: "nowrap",
            }}
          >
            <motion.div>{log.user ?? "-"}</motion.div>
          </TableCell>
          <TableCell
            sx={{
              color: theme.palette.text.secondary,
              fontWeight: 400,
              fontSize: { xs: "11px", sm: "12px" },
              borderBottom: `0.5px solid ${theme.palette.divider}`,
              borderRight: `0.5px solid ${theme.palette.divider}`,
              "&:last-child": { borderRight: "none" },
              padding: { xs: "6px 12px", sm: "6px 24px" },
              whiteSpace: "nowrap",
            }}
          >
            <motion.div>{log.action ?? "-"}</motion.div>
          </TableCell>
          <TableCell
            sx={{
              color: theme.palette.text.secondary,
              fontWeight: 400,
              fontSize: { xs: "11px", sm: "12px" },
              borderBottom: `0.5px solid ${theme.palette.divider}`,
              borderRight: `0.5px solid ${theme.palette.divider}`,
              "&:last-child": { borderRight: "none" },
              padding: { xs: "6px 12px", sm: "6px 24px" },
              whiteSpace: "nowrap",
            }}
          >
            <motion.div>{log.dp_type ?? "-"}</motion.div>
          </TableCell>
          <TableCell
            sx={{
              color: theme.palette.text.secondary,
              fontWeight: 400,
              fontSize: { xs: "11px", sm: "12px" },
              borderBottom: `0.5px solid ${theme.palette.divider}`,
              borderRight: "none",
              padding: { xs: "6px 12px", sm: "6px 24px" },
              whiteSpace: "nowrap",
            }}
          >
            <motion.div>{log.timestamp ?? "-"}</motion.div>
          </TableCell>
        </TableRow>
      ))
    )}
  </AnimatePresence>
</TableBody>

          </Table>
        </TableContainer>

        <Box
          component={motion.div}
          variants={itemVariants}
          sx={{
            display: "flex",
            justifyContent: { xs: "center", sm: "flex-end" },
            mt: 2,
            color: theme.palette.text.secondary,
          }}
        >
          <Typography variant="body2" sx={{ fontSize: { xs: "12px", sm: "14px" } }}>
            <span style={{
              cursor: "pointer",
              marginRight: '4px'
            }}
              onClick={() => onNextPrev('prev')}
            >Prev</span>
            {totalPages?.map((page) => (
              <span key={page} style={{ margin: "0 4px", cursor: 'pointer', fontWeight: currentPage === page ? 800 : 400, textDecoration: currentPage === page ? 'underline' : 'none' }}
                onClick={() => onPageClick(page)}
              >
                {page}
              </span>
            ))}
            <span style={{
              cursor: "pointer",
              marginLeft: '4px'
            }}
              onClick={() => onNextPrev('next')}
            >Next</span>
          </Typography>
        </Box>
      </Box>
    </motion.div>
  );
};

export default MetadataLogs;
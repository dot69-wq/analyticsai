"use client";
import React from "react";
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
} from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";

interface LogEntry {
    user: string;
    action: string;
    dbType: string;
    timestamp: string;
}

interface MetadataLogsProps {
    lastConnected?: string;
    logs?: LogEntry[];
    previewVersion?: string;
}

const BaseComponent: React.FC<MetadataLogsProps> = ({
    logs = [
        {
            user: "1",
            action: "Venkat M",
            dbType: "Snowflake",
            timestamp: "2025-04-26 10:23:00",
        },
        {
            user: "2",
            action: "Anjul K",
            dbType: "PostgreSQL",
            timestamp: "2025-04-26 09:12:41",
        },
        {
            user: "3",
            action: "John Doe",
            dbType: "MySQL",
            timestamp: "2025-04-19 16:00:29",
        },
        {
            user: "4",
            action: "Admin",
            dbType: "Snowflake",
            timestamp: "2025-04-16 22:45:59",
        },
        {
            user: "5",
            action: "William Richards",
            dbType: "Oracle",
            timestamp: "2025-04-15 14:18:22",
        },
    ],
    previewVersion = "1 2 3 4 Next",
}) => {
    const theme = useTheme();
    const isDarkMode = theme.palette.mode === "dark";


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
        // <motion.div initial="hidden" animate="visible" variants={containerVariants} style={{height:"100%"}}>
        <Box
            component={motion.div}
            variants={itemVariants}
            sx={{
                padding: { xs: 2, sm: 3 },
                bgcolor: isDarkMode ? "#262626" : "#ffffff",
                borderRadius: "16px",
                boxShadow: isDarkMode
                    ? "none"
                    : "rgba(100, 100, 111, 0.2) 0px 7px 29px 0px",
                height: "100%"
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
                            fontSize: "16px",
                        }}
                    >
                        Query Results
                    </Typography>
                    <Typography
                        component={motion.span}
                        variants={itemVariants}
                        variant="body2"
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            color: theme.palette.text.secondary,
                            fontSize: "11px",
                            fontWeight: 400,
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
                        Query executed in <span style={{
                            fontWeight: 700, margin: "0 3px"
                        }}>– 12 rows</span>  returned
                    </Typography>
                </Box>
                <Box display="flex" gap={1} sx={{ mt: { xs: 1, sm: 0 } }}>
                    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1.51953 11.9102C1.51953 12.7373 2.05943 13.4141 2.72266 13.4141C2.86782 13.4108 3.0108 13.3781 3.14291 13.3178C3.27503 13.2576 3.39351 13.1711 3.49115 13.0637C3.60198 12.9508 3.75282 12.8861 3.911 12.8836C4.06918 12.8811 4.22196 12.9411 4.33627 13.0504C4.45058 13.1598 4.5172 13.3098 4.52172 13.4679C4.52624 13.6261 4.46829 13.7796 4.36041 13.8953C4.15095 14.1208 3.89764 14.3011 3.61602 14.4253C3.33441 14.5494 3.03041 14.6147 2.72266 14.6172C1.39546 14.6172 0.316406 13.4028 0.316406 11.9102C0.316406 10.4175 1.39546 9.20312 2.72266 9.20312C3.03041 9.20562 3.33441 9.27093 3.61602 9.39506C3.89764 9.51919 4.15095 9.69952 4.36041 9.925C4.46829 10.0407 4.52624 10.1943 4.52172 10.3524C4.5172 10.5105 4.45058 10.6605 4.33627 10.7699C4.22196 10.8792 4.06918 10.9392 3.911 10.9367C3.75282 10.9342 3.60198 10.8695 3.49115 10.7567C3.39351 10.6492 3.27503 10.5627 3.14291 10.5025C3.0108 10.4422 2.86782 10.4095 2.72266 10.4062C2.05943 10.4062 1.51953 11.083 1.51953 11.9102ZM7.50508 11.2567C7.2043 11.1695 6.89299 11.08 6.71929 10.968C6.62529 10.9071 6.6268 10.8928 6.63507 10.8251C6.63638 10.7704 6.65071 10.7169 6.67687 10.6689C6.70302 10.6209 6.74025 10.5798 6.78546 10.5491C7.13136 10.3145 7.93895 10.419 8.27583 10.507C8.43019 10.5484 8.59466 10.5268 8.73307 10.4469C8.87148 10.367 8.97249 10.2354 9.01387 10.081C9.05525 9.92667 9.03362 9.76219 8.95373 9.62379C8.87385 9.48537 8.74225 9.38437 8.58789 9.34299C8.42848 9.30163 7.00879 8.95047 6.11848 9.55053C5.9302 9.67688 5.772 9.84307 5.65505 10.0373C5.53811 10.2316 5.46528 10.4492 5.44172 10.6747C5.29133 11.8688 6.46813 12.2094 7.17121 12.4125C8.07807 12.6749 8.15777 12.7824 8.13221 12.9832C8.1089 13.1644 8.03746 13.2343 7.97129 13.2787C7.62539 13.5088 6.83058 13.396 6.50122 13.3058C6.34726 13.2628 6.18253 13.2827 6.04328 13.3612C5.90402 13.4397 5.80164 13.5703 5.75867 13.7242C5.71569 13.8782 5.73563 14.0429 5.81411 14.1822C5.89259 14.3214 6.02317 14.4238 6.17713 14.4668C6.55008 14.5645 6.93382 14.615 7.31934 14.6172C7.75698 14.6172 8.24425 14.542 8.63451 14.2818C8.82713 14.1538 8.98901 13.9847 9.10849 13.7867C9.22798 13.5887 9.30211 13.3667 9.32556 13.1366C9.49023 11.835 8.24876 11.4718 7.50508 11.2567ZM13.7531 9.23847C13.6787 9.21183 13.5997 9.20011 13.5208 9.20399C13.4419 9.20786 13.3645 9.22725 13.293 9.26105C13.2216 9.29485 13.1575 9.34239 13.1045 9.40097C13.0514 9.45954 13.0104 9.52799 12.9838 9.60241L12.0469 12.2267L11.1092 9.60241C11.0555 9.45214 10.9444 9.32934 10.8002 9.26101C10.656 9.19269 10.4906 9.18444 10.3403 9.23809C10.19 9.29174 10.0672 9.40288 9.99892 9.54707C9.93059 9.69126 9.92235 9.85669 9.976 10.007L11.4799 14.2179C11.5216 14.3348 11.5984 14.4359 11.6999 14.5075C11.8013 14.579 11.9224 14.6174 12.0465 14.6174C12.1706 14.6174 12.2917 14.579 12.3931 14.5075C12.4946 14.4359 12.5714 14.3348 12.6131 14.2179L14.117 10.007C14.1706 9.85679 14.1623 9.69149 14.0941 9.54739C14.0258 9.40329 13.9032 9.29218 13.7531 9.23847ZM14.1523 4.99219V6.79687C14.1523 6.95642 14.089 7.10943 13.9761 7.22224C13.8633 7.33506 13.7103 7.39844 13.5508 7.39844C13.3912 7.39844 13.2382 7.33506 13.1254 7.22224C13.0126 7.10943 12.9492 6.95642 12.9492 6.79687V5.59375H9.33984C9.1803 5.59375 9.02729 5.53037 8.91447 5.41756C8.80166 5.30474 8.73828 5.15173 8.73828 4.99219V1.38281H2.12109V6.79687C2.12109 6.95642 2.05771 7.10943 1.9449 7.22224C1.83209 7.33506 1.67908 7.39844 1.51953 7.39844C1.35999 7.39844 1.20698 7.33506 1.09416 7.22224C0.981348 7.10943 0.917969 6.95642 0.917969 6.79687V1.38281C0.917969 1.06372 1.04473 0.757704 1.27036 0.532075C1.49599 0.306445 1.80201 0.179688 2.12109 0.179688H9.33984C9.41886 0.179626 9.49712 0.195133 9.57015 0.225324C9.64318 0.255516 9.70954 0.299799 9.76545 0.355645L13.9764 4.56658C14.0322 4.62249 14.0765 4.68885 14.1067 4.76188C14.1369 4.83491 14.1524 4.91317 14.1523 4.99219ZM12.0988 4.39062L9.94141 2.23327V4.39062H12.0988Z" fill="#A3A3A3" />
                    </svg>

                    <svg width="21" height="18" viewBox="0 0 21 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8.05143 12.6667V11.75M10.8014 12.6667V11.75M13.5514 12.6667V11.75M6.06685 1.66669C5.61035 1.68013 5.21404 1.75408 4.87793 1.88852C4.56192 2.00791 4.28849 2.21848 4.09235 2.49352C3.91818 2.76119 3.8311 3.11685 3.8311 3.56052V6.46085C3.8311 7.1453 3.6496 7.69591 3.2866 8.11269C2.92421 8.51602 2.3736 8.78491 1.63477 8.91935V9.03944C2.38643 9.17388 2.93704 9.44919 3.2866 9.86535C3.6496 10.2687 3.8311 10.8126 3.8311 11.497V14.4588C3.8311 14.889 3.91818 15.2382 4.09235 15.5065C4.26713 15.7882 4.52227 15.9899 4.85777 16.1115C5.19388 16.2454 5.59721 16.319 6.06777 16.3324M15.5351 1.66669C15.9916 1.68013 16.3879 1.75408 16.724 1.88852C17.0601 2.02235 17.322 2.22402 17.5096 2.49352C17.6838 2.76119 17.7709 3.11685 17.7709 3.56052V6.46085C17.7709 7.1453 17.9524 7.69591 18.3154 8.11269C18.6777 8.51602 19.2284 8.78491 19.9672 8.91935V9.03944C19.2155 9.17388 18.6649 9.44919 18.3154 9.86535C17.9524 10.2687 17.7709 10.8126 17.7709 11.497V14.4588C17.7709 14.889 17.6838 15.2382 17.5096 15.5065C17.3348 15.7882 17.0797 15.9899 16.7442 16.1115C16.4081 16.2454 16.0047 16.319 15.5342 16.3324" stroke="#A3A3A3" strokeWidth="1.375" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>


                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clipPath="url(#clip0_448_562)">
                            <path d="M6.65783 7.63874C6.61509 7.58488 6.56202 7.54011 6.50173 7.50706C6.44143 7.47402 6.37514 7.45336 6.30675 7.44632C6.23836 7.43927 6.16925 7.44598 6.10348 7.46603C6.03772 7.48609 5.97663 7.5191 5.92381 7.56311C5.87099 7.60713 5.82751 7.66126 5.79592 7.72233C5.76433 7.7834 5.74528 7.85017 5.73988 7.91871C5.73447 7.98725 5.74283 8.05618 5.76446 8.12145C5.78609 8.18671 5.82056 8.24699 5.86583 8.29874L8.16861 11.0625L5.86583 13.8262C5.78216 13.9317 5.74305 14.0657 5.75684 14.1996C5.77064 14.3335 5.83625 14.4567 5.93966 14.5428C6.04307 14.629 6.17607 14.6713 6.31027 14.6608C6.44446 14.6502 6.5692 14.5875 6.65783 14.4862L8.83995 11.8679L11.0221 14.4873C11.1097 14.5923 11.2355 14.6582 11.3718 14.6705C11.4392 14.6766 11.5072 14.6693 11.5719 14.6491C11.6365 14.6289 11.6966 14.5962 11.7486 14.5528C11.8006 14.5093 11.8435 14.4561 11.875 14.3961C11.9064 14.3361 11.9257 14.2705 11.9318 14.2031C11.9379 14.1356 11.9306 14.0676 11.9104 14.0029C11.8902 13.9383 11.8575 13.8782 11.8141 13.8262L9.5113 11.0625L11.8141 8.29874C11.8977 8.19329 11.9369 8.0593 11.9231 7.9254C11.9093 7.7915 11.8437 7.6683 11.7403 7.58213C11.6368 7.49595 11.5038 7.45363 11.3696 7.46421C11.2354 7.47479 11.1107 7.53742 11.0221 7.63874L8.83995 10.2571L6.65783 7.63874Z" fill="#A3A3A3" />
                            <path d="M15.0293 15.1875V5.39062L10.3887 0.75H4.7168C4.16979 0.75 3.64518 0.967299 3.25839 1.35409C2.8716 1.74089 2.6543 2.26549 2.6543 2.8125V15.1875C2.6543 15.7345 2.8716 16.2591 3.25839 16.6459C3.64518 17.0327 4.16979 17.25 4.7168 17.25H12.9668C13.5138 17.25 14.0384 17.0327 14.4252 16.6459C14.812 16.2591 15.0293 15.7345 15.0293 15.1875ZM10.3887 3.84375C10.3887 4.25401 10.5516 4.64746 10.8417 4.93756C11.1318 5.22765 11.5253 5.39062 11.9355 5.39062H13.998V15.1875C13.998 15.461 13.8894 15.7233 13.696 15.9167C13.5026 16.1101 13.2403 16.2188 12.9668 16.2188H4.7168C4.44329 16.2188 4.18099 16.1101 3.98759 15.9167C3.7942 15.7233 3.68555 15.461 3.68555 15.1875V2.8125C3.68555 2.539 3.7942 2.27669 3.98759 2.0833C4.18099 1.8899 4.44329 1.78125 4.7168 1.78125H10.3887V3.84375Z" fill="#A3A3A3" />
                        </g>
                        <defs>
                            <clipPath id="clip0_448_562">
                                <rect width="16.5" height="16.5" fill="white" transform="translate(0.591797 0.75)" />
                            </clipPath>
                        </defs>
                    </svg>

                </Box>
            </Box>

            {/* <TableContainer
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
                        // minWidth: "450px" // Ensures table doesn't shrink below this width
                    }}
                >
                    <TableHead>
                        <TableRow
                            sx={{
                                backgroundColor: isDarkMode ? "transparent" : "#f0f0f0",
                            }}
                        >
                            {["id", "name", "email", "last login"].map((head) => (
                                <TableCell
                                    key={head}
                                    sx={{
                                        color: theme.palette.text.primary,
                                        fontWeight: 700,
                                        fontSize: "11px",
                                        borderBottom: `0.5px solid ${theme.palette.divider}`,
                                        borderRight: `0.5px solid ${theme.palette.divider}`,
                                        "&:last-child": {
                                            borderRight: "none",
                                        },
                                        padding: "4px 24px",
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

                    <TableBody>
                        <AnimatePresence>
                            {logs.map((log, index) => (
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
                                            fontSize: "11px",
                                            borderBottom: `0.5px solid ${theme.palette.divider}`,
                                            borderRight: `0.5px solid ${theme.palette.divider}`,
                                            "&:last-child": {
                                                borderRight: "none",
                                            },
                                            padding: "6px 24px",
                                            whiteSpace: "nowrap",
                                        }}
                                    >
                                        <motion.div>{log.user}</motion.div>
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
                                        <motion.div>{log.action}</motion.div>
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
                                        <motion.div>{log.dbType}</motion.div>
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
                                        <motion.div>{log.timestamp}</motion.div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </AnimatePresence>
                    </TableBody>

                </Table>
            </TableContainer> */}

            <TableContainer
                component={motion.div}
                variants={itemVariants}
                sx={{
                    border: `0.5px solid ${theme.palette.divider}`,
                    borderRadius: "8px",
                    boxShadow: "none",
                    overflowX: "auto",
                    overflowY: "auto",
                    WebkitOverflowScrolling: "touch",
                    height: "calc(100% - 4.5rem)", // Make container take full available height
                    "&::-webkit-scrollbar": {
                        height: "6px",
                        width: "6px",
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
                        height: "100%", // Make table take full height
                    }}
                >
                    <TableHead>
                        <TableRow
                            sx={{
                                backgroundColor: isDarkMode ? "transparent" : "#f0f0f0",
                                height: "100%", // Only header row takes full height
                            }}
                        >
                            {["id", "name", "email", "last login"].map((head) => (
                                <TableCell
                                    key={head}
                                    sx={{
                                        color: theme.palette.text.primary,
                                        fontWeight: 700,
                                        fontSize: "11px",
                                        borderBottom: `0.5px solid ${theme.palette.divider}`,
                                        borderRight: `0.5px solid ${theme.palette.divider}`,
                                        "&:last-child": {
                                            borderRight: "none",
                                        },
                                        padding: "4px 24px",
                                        whiteSpace: "nowrap",
                                        height: "100%", // Make header cells take full height
                                    }}
                                >
                                    <motion.div variants={itemVariants} style={{ height: "100%", display: "flex", alignItems: "center" }}>
                                        {head}
                                    </motion.div>
                                </TableCell>
                            ))}
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        <AnimatePresence>
                            {logs.map((log, index) => (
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
                                        // Regular rows keep their default height
                                    }}
                                >
                                    <TableCell
                                        sx={{
                                            color: theme.palette.text.secondary,
                                            fontWeight: 400,
                                            fontSize: "11px",
                                            borderBottom: `0.5px solid ${theme.palette.divider}`,
                                            borderRight: `0.5px solid ${theme.palette.divider}`,
                                            "&:last-child": {
                                                borderRight: "none",
                                            },
                                            padding: "6px 24px",
                                            whiteSpace: "nowrap",
                                        }}
                                    >
                                        <motion.div>{log.user}</motion.div>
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
                                        <motion.div>{log.action}</motion.div>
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
                                        <motion.div>{log.dbType}</motion.div>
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
                                        <motion.div>{log.timestamp}</motion.div>
                                    </TableCell>
                                </TableRow>
                            ))}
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
                <Typography variant="body2" sx={{ fontSize: { xs: "12px", sm: "14px" }, mb: 2 }}>
                    Prev {previewVersion}
                </Typography>
            </Box>
        </Box>
        // </motion.div>
    );
};

export default BaseComponent;
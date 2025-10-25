import React, { Dispatch, SetStateAction, useEffect, useState } from 'react';
import {
    Box,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Chip,
    InputAdornment,
    MenuItem,
    TextField,
    Autocomplete,
    useTheme,
    Menu,
    IconButton,
} from '@mui/material';

interface WorkflowJob {
    id: string;
    jobName: string;
    jobType: string;
    pipelineType: string;
    lastRun: string;
    status: 'Success' | 'Failed' | 'Paused';
    schedule: string;
    alerts: string;
}

interface tableType {
    setViewWorkflowState: Dispatch<SetStateAction<boolean>>
}

const WorkflowTable = (props: tableType) => {
    const { setViewWorkflowState } = props;

    const data: WorkflowJob[] = [
        {
            id: '1',
            jobName: 'Daily_ETL_Pipeline',
            jobType: 'Customer_Akerts',
            pipelineType: 'SQL → Python → DBT',
            lastRun: '10 Jun 25',
            status: 'Success',
            schedule: 'Cron: 5:30 AM',
            alerts: 'Slack',
        },
        {
            id: '2',
            jobName: 'Daily_ETL_Pipeline',
            jobType: 'Sales_Metrics_Sync',
            pipelineType: 'SQL → Python',
            lastRun: '11 Jun 25',
            status: 'Failed',
            schedule: 'Interval: 1h',
            alerts: 'None',
        },
        {
            id: '3',
            jobName: 'Daily_ETL_Pipeline',
            jobType: 'Daily_ETL_Pipeline',
            pipelineType: 'DBT Only',
            lastRun: '12 Jun 25',
            status: 'Paused',
            schedule: 'Manual Only',
            alerts: 'Email',
        },
        {
            id: '4',
            jobName: 'Daily_ETL_Pipeline',
            jobType: 'Customer_Akerts',
            pipelineType: 'SQL → Python → DBT',
            lastRun: '10 Jun 25',
            status: 'Success',
            schedule: 'Cron: 5:30 AM',
            alerts: 'Slack',
        },
        {
            id: '5',
            jobName: 'Daily_ETL_Pipeline',
            jobType: 'Sales_Metrics_Sync',
            pipelineType: 'SQL → Python',
            lastRun: '11 Jun 25',
            status: 'Failed',
            schedule: 'Interval: 1h',
            alerts: 'None',
        },
        {
            id: '6',
            jobName: 'Daily_ETL_Pipeline',
            jobType: 'Customer_Akerts',
            pipelineType: 'DBT Only',
            lastRun: '12 Jun 25',
            status: 'Paused',
            schedule: 'Manual Only',
            alerts: 'Email',
        },
        {
            id: '7',
            jobName: 'Daily_ETL_Pipeline',
            jobType: 'Customer_Akerts',
            pipelineType: 'SQL → Python',
            lastRun: '11 Jun 25',
            status: 'Failed',
            schedule: 'Interval: 1h',
            alerts: 'None',
        },
    ];

    const theme = useTheme();
    const isDarkMode = theme.palette.mode === "dark";

    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [menuRowId, setMenuRowId] = useState<string | null>(null);
    const open = Boolean(anchorEl);

    const handleMenuClick = (event: React.MouseEvent<HTMLElement>, id: string) => {
        setAnchorEl(event.currentTarget);
        setMenuRowId(id);
    };

    const handleClose = () => {
        setAnchorEl(null);
        setMenuRowId(null);
    };

    useEffect(() => {
        setViewWorkflowState(false);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    return (
        <Box sx={{ borderRadius: "8px", height: "100%", flex: 1, display: 'flex', flexDirection: "column", alignItems: 'center', }}>
            <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                width={'100%'}
                my={2}
            >
                {/* Left Filters */}
                <Box display="flex" gap={2} alignItems="center">

                    <Autocomplete
                        sx={{ width: "117px", height: "36px" }}
                        options={["Status 1", "Status 2", "Status 3"]}
                        fullWidth
                        disableClearable // This removes the clear (X) button
                        clearOnBlur={false} // Prevents clearing the input on blur
                        popupIcon={<svg width="8" height="6" viewBox="0 0 8 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M4.00053 5.031L0.0195312 1.05L0.550531 0.518997L4.00053 3.969L7.45053 0.518997L7.98153 1.05L4.00053 5.031Z" fill={"white"} />
                        </svg>
                        }
                        componentsProps={{
                            paper: {
                                sx: {
                                    "& .MuiAutocomplete-option": {
                                        fontSize: "12px", // Set your desired font size
                                    },
                                },
                            },
                        }}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                variant="outlined"
                                size="small"
                                placeholder="Status"
                                sx={{
                                    borderRadius: "4px",

                                    // minHeight: input.hasError ? "60px" : "auto",
                                    "& .MuiOutlinedInput-root": {
                                        borderRadius: "4px",
                                        backgroundColor: isDarkMode
                                            ? "#404040"
                                            : "#e0e0e0",
                                        "&:hover fieldset": {
                                            border: "none",
                                        },
                                        "& fieldset": {
                                            border: "none", // This removes the border completely
                                        },
                                        "&.Mui-focused fieldset": {
                                            border: "none",
                                        },
                                    },
                                    "& .MuiInputLabel-root": {
                                        fontWeight: 500,
                                    },
                                    "& .MuiInputBase-input::placeholder": {
                                        fontSize: "12px",
                                    },
                                    "& .MuiInputBase-input": {
                                        fontSize: "12px",
                                        fontWeight: 400,
                                    },
                                }}
                            />
                        )}
                    />



                    <Autocomplete
                        sx={{ width: "117px" }}
                        options={["Job 1", "Job 2", "Job 3"]}
                        fullWidth
                        disableClearable // This removes the clear (X) button
                        clearOnBlur={false} // Prevents clearing the input on blur
                        popupIcon={<svg width="8" height="6" viewBox="0 0 8 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M4.00053 5.031L0.0195312 1.05L0.550531 0.518997L4.00053 3.969L7.45053 0.518997L7.98153 1.05L4.00053 5.031Z" fill={"white"} />
                        </svg>
                        }
                        componentsProps={{
                            paper: {
                                sx: {
                                    "& .MuiAutocomplete-option": {
                                        fontSize: "12px", // Set your desired font size
                                    },
                                },
                            },
                        }}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                variant="outlined"
                                size="small"
                                placeholder="Job Type"
                                sx={{
                                    borderRadius: "4px",
                                    // minHeight: input.hasError ? "60px" : "auto",
                                    "& .MuiOutlinedInput-root": {
                                        borderRadius: "4px",
                                        backgroundColor: isDarkMode
                                            ? "#404040"
                                            : "#e0e0e0",
                                        "&:hover fieldset": {
                                            border: "none",
                                        },
                                        "& fieldset": {
                                            border: "none", // This removes the border completely
                                        },
                                        "&.Mui-focused fieldset": {
                                            border: "none",
                                        },
                                    },
                                    "& .MuiInputLabel-root": {
                                        fontWeight: 500,
                                    },
                                    "& .MuiInputBase-input::placeholder": {
                                        fontSize: "12px",
                                    },
                                    "& .MuiInputBase-input": {
                                        fontSize: "12px",
                                        fontWeight: 400,
                                    },
                                }}
                            />
                        )}
                    />

                    <TextField
                        variant="outlined"
                        size="small"
                        placeholder="Search..."
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M14 14L11.3333 11.3333M12.6667 7.33333C12.6667 8.74782 12.1048 10.1044 11.1046 11.1046C10.1044 12.1048 8.74782 12.6667 7.33333 12.6667C5.91885 12.6667 4.56229 12.1048 3.5621 11.1046C2.5619 10.1044 2 8.74782 2 7.33333C2 5.91885 2.5619 4.56229 3.5621 3.5621C4.56229 2.5619 5.91885 2 7.33333 2C8.74782 2 10.1044 2.5619 11.1046 3.5621C12.1048 4.56229 12.6667 5.91885 12.6667 7.33333Z" stroke="gray" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>

                                </InputAdornment>
                            ),
                        }}
                        sx={{
                            width: "236px",
                            borderRadius: "4px",
                            // minHeight: input.hasError ? "60px" : "auto",
                            "& .MuiOutlinedInput-root": {
                                borderRadius: "4px",
                                backgroundColor: isDarkMode
                                    ? "#404040"
                                    : "#e0e0e0",
                                "&:hover fieldset": {
                                    border: "none",
                                },
                                "& fieldset": {
                                    border: "none", // This removes the border completely
                                },
                                "&.Mui-focused fieldset": {
                                    border: "none",
                                },
                            },
                            "& .MuiInputLabel-root": {
                                fontWeight: 500,
                            },
                            "& .MuiInputBase-input::placeholder": {
                                fontSize: "12px",
                            },
                            "& .MuiInputBase-input": {
                                fontSize: "12px",
                                fontWeight: 400,
                            },
                        }}
                    />


                </Box>

                {/* Right Status */}
                <Box display="flex" alignItems="center" gap={0.5}>
                    <Chip
                        icon={<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clipPath="url(#clip0_448_1914)">
                                <path d="M9.82148 1.08671C8.09491 1.08671 6.40712 1.59658 4.97153 2.55184C3.53594 3.50711 2.41704 4.86486 1.75631 6.45341C1.09558 8.04196 0.922703 9.78995 1.25954 11.4763C1.59638 13.1627 2.4278 14.7118 3.64866 15.9276C4.86953 17.1434 6.42501 17.9714 8.1184 18.3069C9.81179 18.6423 11.567 18.4701 13.1622 17.8121C14.7573 17.1541 16.1207 16.0399 17.0799 14.6102C18.0392 13.1806 18.5512 11.4997 18.5512 9.7803C18.5512 7.47462 17.6314 5.26337 15.9943 3.633C14.3572 2.00264 12.1367 1.08671 9.82148 1.08671ZM15.523 6.86252L8.3538 13.9967L4.11991 9.7803C3.9752 9.6362 3.89391 9.44075 3.89391 9.23695C3.89391 9.03316 3.9752 8.83771 4.11991 8.6936C4.26461 8.5495 4.46087 8.46854 4.66551 8.46854C4.87015 8.46854 5.06641 8.5495 5.21112 8.6936L8.36471 11.8342L14.4428 5.78668C14.5144 5.71533 14.5995 5.65873 14.6931 5.62011C14.7867 5.5815 14.887 5.56162 14.9884 5.56162C15.0897 5.56162 15.19 5.5815 15.2836 5.62011C15.3772 5.65873 15.4623 5.71533 15.534 5.78668C15.6056 5.85804 15.6624 5.94275 15.7012 6.03597C15.74 6.1292 15.76 6.22912 15.76 6.33003C15.76 6.43094 15.74 6.53086 15.7012 6.62409C15.6624 6.71732 15.6056 6.80203 15.534 6.87338L15.523 6.86252Z" fill="#319F43" />
                            </g>
                            <defs>
                                <clipPath id="clip0_448_1914">
                                    <rect width="19.5058" height="19.5058" fill="white" />
                                </clipPath>
                            </defs>
                        </svg>
                        }
                        label={
                            <Typography sx={{
                                fontWeight: 400,
                                fontSize: "13px",
                                color: "#A3A3A3"
                            }}>
                                Configured Workflows: <span style={{
                                    fontWeight: 700,
                                    fontSize: "13px"
                                }} >3</span>
                            </Typography>
                        }
                        sx={{ backgroundColor: "transparent", color: "#fff" }}
                    />
                    <Chip
                        icon={<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M1.99609 17.9305V3.26009C1.99609 2.81183 2.15613 2.42822 2.47621 2.10928C2.79629 1.79033 3.18061 1.63059 3.62916 1.63004H16.6937C17.1427 1.63004 17.5273 1.78979 17.8474 2.10928C18.1675 2.42877 18.3273 2.81237 18.3267 3.26009V13.0404C18.3267 13.4887 18.167 13.8725 17.8474 14.192C17.5279 14.5115 17.1433 14.671 16.6937 14.6704H5.26222L1.99609 17.9305ZM10.1614 12.2254C10.3928 12.2254 10.5868 12.1471 10.7436 11.9906C10.9004 11.8342 10.9785 11.6407 10.9779 11.4103C10.9774 11.18 10.899 10.9865 10.7428 10.83C10.5865 10.6736 10.3928 10.5953 10.1614 10.5953C9.93006 10.5953 9.73627 10.6736 9.58004 10.83C9.42381 10.9865 9.34542 11.18 9.34488 11.4103C9.34433 11.6407 9.42272 11.8344 9.58004 11.9915C9.73735 12.1485 9.93114 12.2264 10.1614 12.2254ZM9.34488 8.96526H10.9779V4.07512H9.34488V8.96526Z" fill="#FF6A55" />
                        </svg>

                        }
                        label={
                            <Typography sx={{
                                fontWeight: 400,
                                fontSize: "13px",
                                color: "#A3A3A3"
                            }}>
                                Failed Last 24h: <span style={{
                                    fontWeight: 700,
                                    fontSize: "13px"
                                }} >1</span>
                            </Typography>
                        }
                        sx={{ backgroundColor: "transparent", color: "#fff" }}
                    />
                    <Chip
                        icon={<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M9.84609 1.63004C5.35089 1.63004 1.70703 5.27891 1.70703 9.78029C1.70703 14.2817 5.35089 17.9305 9.84609 17.9305C14.3413 17.9305 17.9851 14.2817 17.9851 9.78029C17.9851 5.27891 14.3413 1.63004 9.84609 1.63004ZM9.03218 13.0404H7.40437V6.52019H9.03218V13.0404ZM12.2878 13.0404H10.66V6.52019H12.2878V13.0404Z" fill="#CF9E00" />
                        </svg>

                        }
                        label={
                            <Typography sx={{
                                fontWeight: 400,
                                fontSize: "13px",
                                color: "#A3A3A3"
                            }}>
                                Paused: <span style={{
                                    fontWeight: 700,
                                    fontSize: "13px"
                                }} >1</span>
                            </Typography>
                        }
                        sx={{ backgroundColor: "transparent", color: "#fff" }}
                    />

                </Box>
            </Box>

            <TableContainer
                component={Paper}
                sx={{
                    mb: 1,
                    backgroundColor: "transparent",
                    borderRadius: "10px",
                    p: 1,
                    border: "1px solid #A3A3A34F",
                    '--Paper-shadow': 'none !important',
                    '--Paper-overlay': 'none !important',
                }}
            >
                <Table sx={{ minWidth: 650, }} aria-label="workflow table">
                    <TableHead>
                        <TableRow sx={{ "& td, & th": { borderBottom: "none" }, }}>
                            {["Workflow Name", "Job Types", "Last Run", "Status", "Schedule", "Alerts", "Actions"].map(
                                (header) => (
                                    <TableCell key={header} sx={{
                                        fontWeight: 600,
                                        fontSize: "12px",
                                        p: 1
                                    }}>
                                        {header}
                                    </TableCell>
                                )
                            )}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {data.map((row) => (
                            <TableRow
                                key={row.id}
                                sx={{
                                    "& td, & th": { borderBottom: "none" },
                                }}
                            >
                                <TableCell sx={{ color: "#E0E0E0", padding: "4px 8px" }}>
                                    <Typography
                                        sx={{
                                            textDecoration: "underline",
                                            color: "#A3A3A3",
                                            fontWeight: 500,
                                            fontSize: "12px"
                                        }}
                                        onClick={() => setViewWorkflowState(true)}
                                    >
                                        {row.jobName}
                                    </Typography>
                                </TableCell>
                                <TableCell sx={{
                                    color: "#A3A3A3", fontWeight: 500,
                                    fontSize: "12px", p: 1
                                }}>{row.jobType}</TableCell>
                                <TableCell sx={{
                                    color: "#A3A3A3", fontWeight: 500,
                                    fontSize: "12px", p: 1
                                }}>{row.lastRun}</TableCell>
                                <TableCell sx={{ p: 1 }}>

                                    <Chip
                                        icon={row.status === "Success" ? <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <g clipPath="url(#clip0_448_1964)">
                                                <path d="M7.50065 0.833344C6.18211 0.833344 4.89318 1.22434 3.79685 1.95688C2.70052 2.68942 1.84604 3.73061 1.34146 4.94879C0.836873 6.16696 0.704851 7.50741 0.962086 8.80061C1.21932 10.0938 1.85426 11.2817 2.78661 12.2141C3.71896 13.1464 4.90685 13.7813 6.20005 14.0386C7.49326 14.2958 8.8337 14.1638 10.0519 13.6592C11.2701 13.1546 12.3112 12.3001 13.0438 11.2038C13.7763 10.1075 14.1673 8.81855 14.1673 7.50001C14.1673 5.7319 13.4649 4.03621 12.2147 2.78597C10.9645 1.53572 9.26876 0.833344 7.50065 0.833344ZM11.8548 5.26251L6.37982 10.7333L3.14649 7.50001C3.03598 7.3895 2.9739 7.23962 2.9739 7.08334C2.9739 6.92706 3.03598 6.77718 3.14649 6.66668C3.25699 6.55617 3.40687 6.49409 3.56315 6.49409C3.71943 6.49409 3.86931 6.55617 3.97982 6.66668L6.38815 9.07501L11.0298 4.43751C11.0845 4.38279 11.1495 4.33939 11.221 4.30978C11.2925 4.28016 11.3691 4.26492 11.4465 4.26492C11.5239 4.26492 11.6005 4.28016 11.672 4.30978C11.7435 4.33939 11.8084 4.38279 11.8632 4.43751C11.9179 4.49223 11.9613 4.55719 11.9909 4.62868C12.0205 4.70017 12.0357 4.77679 12.0357 4.85418C12.0357 4.93156 12.0205 5.00818 11.9909 5.07968C11.9613 5.15117 11.9179 5.21613 11.8632 5.27084L11.8548 5.26251Z" fill="#319F43" />
                                            </g>
                                            <defs>
                                                <clipPath id="clip0_448_1964">
                                                    <rect width="14.8543" height="15" fill="white" />
                                                </clipPath>
                                            </defs>
                                        </svg>
                                            : row.status === "Failed" ? <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M1.25391 13.75V2.5C1.25391 2.15625 1.37688 1.86208 1.62283 1.6175C1.86879 1.37292 2.1641 1.25042 2.50877 1.25H12.5476C12.8927 1.25 13.1882 1.3725 13.4342 1.6175C13.6801 1.8625 13.8029 2.15667 13.8025 2.5V10C13.8025 10.3438 13.6797 10.6381 13.4342 10.8831C13.1887 11.1281 12.8931 11.2504 12.5476 11.25H3.76362L1.25391 13.75ZM7.5282 9.375C7.70597 9.375 7.85509 9.315 7.97556 9.195C8.09602 9.075 8.15605 8.92667 8.15563 8.75C8.15521 8.57333 8.09498 8.425 7.97493 8.305C7.85488 8.185 7.70597 8.125 7.5282 8.125C7.35043 8.125 7.20152 8.185 7.08147 8.305C6.96142 8.425 6.90119 8.57333 6.90077 8.75C6.90035 8.92667 6.96059 9.07521 7.08147 9.19563C7.20236 9.31604 7.35127 9.37583 7.5282 9.375ZM6.90077 6.875H8.15563V3.125H6.90077V6.875Z" fill="#FF6A55" />
                                            </svg>
                                                : <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M7.18455 1.25C3.71381 1.25 0.900391 4.04813 0.900391 7.5C0.900391 10.9519 3.71381 13.75 7.18455 13.75C10.6553 13.75 13.4687 10.9519 13.4687 7.5C13.4687 4.04813 10.6553 1.25 7.18455 1.25ZM6.55613 10H5.2993V5H6.55613V10ZM9.06979 10H7.81296V5H9.06979V10Z" fill="#CF9E00" />
                                                </svg>
                                        }
                                        label={
                                            <Typography sx={{
                                                fontWeight: 400,
                                                fontSize: "13px",
                                                color: "#A3A3A3"
                                            }}>
                                                {row.status}
                                            </Typography>
                                        }
                                        sx={{ backgroundColor: "transparent", ml: "-8px" }}
                                    />
                                </TableCell>
                                <TableCell sx={{
                                    color: "#A3A3A3", fontWeight: 500,
                                    fontSize: "12px", p: 1
                                }}>{row.schedule}</TableCell>
                                <TableCell sx={{
                                    color: "#A3A3A3", fontWeight: 500,
                                    fontSize: "12px", p: 1
                                }}>


                                    <Chip
                                        icon={row.alerts === "None" ? <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M5.07001 9.93063C5.01143 9.87203 4.97852 9.79256 4.97852 9.70969C4.97852 9.62683 5.01143 9.54736 5.07001 9.48876L7.05876 7.50001L5.07001 5.51126C5.01309 5.45232 4.98159 5.37338 4.9823 5.29144C4.98301 5.20951 5.01588 5.13113 5.07382 5.07319C5.13176 5.01525 5.21014 4.98238 5.29207 4.98167C5.37401 4.98096 5.45295 5.01246 5.51189 5.06938L7.50064 7.05813L9.48939 5.06938C9.54832 5.01246 9.62726 4.98096 9.7092 4.98167C9.79114 4.98238 9.86951 5.01525 9.92745 5.07319C9.98539 5.13113 10.0183 5.20951 10.019 5.29144C10.0197 5.37338 9.98819 5.45232 9.93126 5.51126L7.94251 7.50001L9.93126 9.48876C9.98819 9.54769 10.0197 9.62663 10.019 9.70857C10.0183 9.79051 9.98539 9.86888 9.92745 9.92682C9.86951 9.98476 9.79114 10.0176 9.7092 10.0183C9.62726 10.0191 9.54832 9.98756 9.48939 9.93063L7.50064 7.94188L5.51189 9.93063C5.45328 9.98922 5.37381 10.0221 5.29095 10.0221C5.20809 10.0221 5.12861 9.98922 5.07001 9.93063Z" fill="white" />
                                            <path fillRule="evenodd" clipRule="evenodd" d="M7.5 13.75C10.9519 13.75 13.75 10.9519 13.75 7.5C13.75 4.04813 10.9519 1.25 7.5 1.25C4.04813 1.25 1.25 4.04813 1.25 7.5C1.25 10.9519 4.04813 13.75 7.5 13.75ZM7.5 13.125C10.6066 13.125 13.125 10.6066 13.125 7.5C13.125 4.39344 10.6066 1.875 7.5 1.875C4.39344 1.875 1.875 4.39344 1.875 7.5C1.875 10.6066 4.39344 13.125 7.5 13.125Z" fill="white" />
                                        </svg>
                                            : <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M13.125 4.37499L5.625 11.875L2.1875 8.43749L3.06875 7.55624L5.625 10.1062L12.2437 3.49374L13.125 4.37499Z" fill="white" />
                                            </svg>
                                        }
                                        label={
                                            <Typography sx={{
                                                fontWeight: 400,
                                                fontSize: "13px",
                                                color: "#A3A3A3"
                                            }}>
                                                {row.alerts}
                                            </Typography>
                                        }
                                        sx={{ backgroundColor: "transparent", ml: "-8px" }}
                                    />
                                </TableCell>
                                <TableCell sx={{ p: 1 }}>
                                    <IconButton
                                        size="small"
                                        onClick={(e) => handleMenuClick(e, row.id)}
                                        sx={{ color: "#A3A3A3" }}
                                    >

                                        <svg

                                            width="19" height="5" viewBox="0 0 19 5" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M2.20833 0.416672C1.0625 0.416672 0.125 1.35417 0.125 2.50001C0.125 3.64584 1.0625 4.58334 2.20833 4.58334C3.35417 4.58334 4.29167 3.64584 4.29167 2.50001C4.29167 1.35417 3.35417 0.416672 2.20833 0.416672ZM16.7917 0.416672C15.6458 0.416672 14.7083 1.35417 14.7083 2.50001C14.7083 3.64584 15.6458 4.58334 16.7917 4.58334C17.9375 4.58334 18.875 3.64584 18.875 2.50001C18.875 1.35417 17.9375 0.416672 16.7917 0.416672ZM9.5 0.416672C8.35417 0.416672 7.41667 1.35417 7.41667 2.50001C7.41667 3.64584 8.35417 4.58334 9.5 4.58334C10.6458 4.58334 11.5833 3.64584 11.5833 2.50001C11.5833 1.35417 10.6458 0.416672 9.5 0.416672Z" fill="#A3A3A3" />
                                        </svg>
                                    </IconButton>

                                    <Menu
                                        anchorEl={anchorEl}
                                        open={open && menuRowId === row.id}
                                        onClose={handleClose}
                                        PaperProps={{
                                            sx: {
                                                backgroundColor: "#3E3D3D",
                                                color: "#FFF",
                                                borderRadius: 1,
                                                '--Paper-shadow': 'none !important',
                                                '--Paper-overlay': 'none !important',
                                            },
                                        }}
                                    >
                                        <MenuItem onClick={handleClose} sx={{
                                            fontWight: 400,
                                            fontSize: "11px"
                                        }}>View Details</MenuItem>
                                        <MenuItem onClick={handleClose} sx={{
                                            fontWight: 400,
                                            fontSize: "11px"
                                        }}>Run Now</MenuItem>
                                        <MenuItem onClick={handleClose} sx={{
                                            fontWight: 400,
                                            fontSize: "11px"
                                        }}>Retry</MenuItem>
                                        <MenuItem onClick={handleClose} sx={{
                                            fontWight: 400,
                                            fontSize: "11px"
                                        }}>Pause</MenuItem>
                                        <MenuItem onClick={handleClose} sx={{
                                            fontWight: 400,
                                            fontSize: "11px"
                                        }}>Resume</MenuItem>
                                    </Menu>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>


            {/* <Box sx={{ width: "100%", ml: "2rem" }}>
                <Pagination
                    count={4}
                    shape="rounded"
                    renderItem={(item) => (
                        <PaginationItem
                            slots={{ previous: () => 'Prev', next: () => 'Next' }}
                            {...item}
                            sx={{
                                color: '#ccc',
                                backgroundColor: 'transparent',
                                border: 'none',
                                '&.Mui-selected': {
                                    color: '#fff',
                                    fontWeight: 'bold',
                                    backgroundColor: 'transparent',
                                    textDecoration: 'underline',
                                },
                                '&:hover': {
                                    backgroundColor: 'transparent',
                                    textDecoration: 'underline',
                                },
                            }}
                        />
                    )}
                    sx={{
                        button: {
                            minWidth: 'unset',
                            padding: '4px 8px',
                            fontSize: '14px',
                        },
                        color: '#ccc',
                    }}
                />
            </Box> */}

        </Box >
    );
};

// Custom PaginationItem to handle "Prev" and "Next" text
// const PaginationItem = ({ type, page, ...props }: PaginationItemProps & { page?: number }) => {
//     const buttonProps: ButtonProps = {
//         ...props,
//         sx: {
//             fontWeight: 400,
//             fontSize: "10.69px",
//             textTransform: "capitalize",
//             color: "#919191",
//             ...(type === 'page' && { width: "1rem" }),
//             ...props.sx,
//         }
//     };

//     if (type === 'previous') {
//         return <Button {...buttonProps}>Prev</Button>;
//     }
//     if (type === 'next') {
//         return <Button {...buttonProps}>Next</Button>;
//     }
//     return <Button {...buttonProps}>{page}</Button>;
// };

export default WorkflowTable;


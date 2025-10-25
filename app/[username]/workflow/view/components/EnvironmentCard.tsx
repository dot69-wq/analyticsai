import React from 'react';
import { Box, Typography, Divider, Stack } from '@mui/material';

const data1 = [
    { key: "PYTHONPATH", value: "/usr/src/workflows/jobd/" },
    { key: "DEPLOY_ENV", value: "staging" },
    { key: "DATA_BUCKET", value: "s3://company-etl-data" },
    { key: "LOG_LEVEL", value: "INFO" }
]

const data2 = [
    { key: "Owner", value: "alice@company.com" },
    { key: "Editors", value: "bob@company.com, clara@company.com" },
    { key: "Viewers", value: "gatm@company.com, rahul@company.com" },
    { key: "Auth", value: "OAuth2 / SSO" }
]

const data3 = [
    { key: "Databases Connected", value: "/usr/src/workflows/jobd/ " },
    { key: "Secrets Manager", value: "AWS Secrets Manager" },
    { key: "Storage Provider", value: "Azure Blob Storage" },
    { key: "Logging System", value: "Enabled (central store)" }
]

const EnvironmentInfoCard: React.FC = () => {
    return (
        <Box sx={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", mt: 3 }}>

            <Stack spacing={1} sx={{ width: "33.33%" }}>
                <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 0.5 }}>
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10.205 1.5C10.9 2.855 11.175 4.42 11 6C10.9 7.58 10.35 9.145 9.41495 10.5L8.64995 10C9.45495 8.785 9.92495 7.4 9.99995 6C10.17 4.6 9.94495 3.215 9.34995 2L10.205 1.5ZM2.58495 1.5L3.34995 2C2.54495 3.215 2.07495 4.6 1.99995 6C1.82995 7.4 2.05995 8.785 2.64995 10L1.80495 10.5C1.10495 9.145 0.824951 7.585 0.999951 6C1.09995 4.42 1.64995 2.855 2.58495 1.5ZM6.03995 5.34L7.19995 3.725H8.46495L6.57495 6.225L7.67495 8.685H6.54495L5.85495 7L4.63995 8.665H3.37995L5.32995 6.105L4.26495 3.725H5.39995L6.03995 5.34Z" fill="white" />
                    </svg>

                    <Typography sx={{
                        fontWeight: 800,
                        fontSize: "11px",
                    }}>
                        Environment Variables
                    </Typography>
                </Stack>

                {data1?.map((e, index) => (
                    <Box key={index} sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <Typography sx={{
                            fontWeight: 500,
                            fontSize: "12px",
                            color: "#A3A3A3"
                        }}>
                            {e?.key}
                        </Typography>
                        <Typography sx={{
                            fontWeight: 400,
                            fontSize: "11px",
                            color: "#F5f5f5"
                        }}>
                            {e?.value}
                        </Typography>
                    </Box>
                ))}

            </Stack >

            <Divider orientation="vertical" variant="middle" flexItem sx={{ mx: "2rem" }} />

            <Stack spacing={1} sx={{ width: "33.33%" }}>
                <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 0.5 }}>
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clipPath="url(#clip0_448_4238)">
                            <path d="M6 11.25H5.25V9.375C5.2497 9.07672 5.13108 8.79075 4.92017 8.57983C4.70925 8.36892 4.42328 8.2503 4.125 8.25H2.625C2.32672 8.2503 2.04075 8.36892 1.82983 8.57983C1.61892 8.79075 1.5003 9.07672 1.5 9.375V11.25H0.75V9.375C0.750595 8.8779 0.948331 8.40133 1.29983 8.04983C1.65133 7.69833 2.1279 7.5006 2.625 7.5H4.125C4.6221 7.5006 5.09867 7.69833 5.45017 8.04983C5.80167 8.40133 5.9994 8.8779 6 9.375V11.25ZM3.375 3.75C3.67337 3.75 3.95952 3.86853 4.1705 4.0795C4.38147 4.29048 4.5 4.57663 4.5 4.875C4.5 5.17337 4.38147 5.45952 4.1705 5.6705C3.95952 5.88147 3.67337 6 3.375 6C3.07663 6 2.79048 5.88147 2.5795 5.6705C2.36853 5.45952 2.25 5.17337 2.25 4.875C2.25 4.57663 2.36853 4.29048 2.5795 4.0795C2.79048 3.86853 3.07663 3.75 3.375 3.75ZM3.375 3C2.87772 3 2.40081 3.19754 2.04917 3.54917C1.69754 3.90081 1.5 4.37772 1.5 4.875C1.5 5.37228 1.69754 5.84919 2.04917 6.20083C2.40081 6.55246 2.87772 6.75 3.375 6.75C3.87228 6.75 4.34919 6.55246 4.70083 6.20083C5.05246 5.84919 5.25 5.37228 5.25 4.875C5.25 4.37772 5.05246 3.90081 4.70083 3.54917C4.34919 3.19754 3.87228 3 3.375 3ZM10.5 3H8.25V1.875C8.25 1.46175 8.58637 1.125 9 1.125C9.41362 1.125 9.75 1.46175 9.75 1.875H10.5C10.5 1.04775 9.82725 0.375 9 0.375C8.17275 0.375 7.5 1.04775 7.5 1.875V3C7.08637 3 6.75 3.33675 6.75 3.75V6C6.75 6.41363 7.08637 6.75 7.5 6.75H10.5C10.9136 6.75 11.25 6.41363 11.25 6V3.75C11.25 3.33675 10.9136 3 10.5 3ZM10.5 6H7.5V3.75H10.5V6Z" fill="white" />
                        </g>
                        <defs>
                            <clipPath id="clip0_448_4238">
                                <rect width="12" height="12" fill="white" />
                            </clipPath>
                        </defs>
                    </svg>


                    <Typography sx={{
                        fontWeight: 800,
                        fontSize: "11px",
                    }}>
                        EAccess Control
                    </Typography>
                </Stack>

                {data2?.map((e, index) => (
                    <Box key={index} sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <Typography sx={{
                            fontWeight: 500,
                            fontSize: "12px",
                            color: "#A3A3A3"
                        }}>
                            {e?.key}
                        </Typography>
                        <Typography sx={{
                            fontWeight: 400,
                            fontSize: "11px",
                            color: "#F5f5f5"
                        }}>
                            {e?.value}
                        </Typography>
                    </Box>
                ))}

            </Stack >

            <Divider orientation="vertical" variant="middle" flexItem sx={{ mx: "2rem" }} />

            <Stack spacing={1} sx={{ width: "33.33%" }}>
                <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 0.5 }}>
                    <svg width="10" height="12" viewBox="0 0 10 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M2.125 1.875H0.625V10.875H4.375M5.875 1.875H7.375V5.625M5.125 7.125V10.125C5.125 10.3748 5.5 10.875 7 10.875C8.5 10.875 8.875 10.2502 8.875 10.125V7.125M5.125 7.125C5.125 6.75 5.875 6.375 7 6.375C8.125 6.375 8.875 6.75 8.875 7.125M5.125 7.125C5.125 7.37475 5.5 7.875 7 7.875C8.5 7.875 8.875 7.37475 8.875 7.125M5.125 8.625C5.125 8.87475 5.5 9.375 7 9.375C8.5 9.375 8.875 8.87475 8.875 8.625M2.125 1.125H5.875L5.40625 2.625H2.59375L2.125 1.125Z" stroke="white" strokeWidth="0.75" strokeLinejoin="round" />
                    </svg>

                    <Typography sx={{
                        fontWeight: 800,
                        fontSize: "11px",
                    }}>
                        Integrations
                    </Typography>
                </Stack>

                {data3?.map((e, index) => (
                    <Box key={index} sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <Typography sx={{
                            fontWeight: 500,
                            fontSize: "12px",
                            color: "#A3A3A3"
                        }}>
                            {e?.key}
                        </Typography>
                        <Typography sx={{
                            fontWeight: 400,
                            fontSize: "11px",
                            color: "#F5f5f5"
                        }}>
                            {e?.value}
                        </Typography>
                    </Box>
                ))}

            </Stack >
        </Box>
    );
};

export default EnvironmentInfoCard;
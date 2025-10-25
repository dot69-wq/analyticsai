import React from "react";
import {
    Box,
    Typography,
    Stack,
} from "@mui/material";

const data1 = [
    { key: "SLA Duration", value: "30 minutes" },
    { key: "Retry Attempts", value: "2" },
    { key: "Retry Delay", value: "15 minutes" },
    { key: "Timeout Per Task", value: "10 minutes" }
]

const data2 = [
    { key: "POSTGRES_PASSWORD", value: "Env Config" },
    { key: "SNOWFLAKE_API_KEY", value: "AWS Secrets Manager" },
    { key: "SLACK_WEBHOOK", value: "HashiCorp Vault" },
    { key: "GITHUB_DEPLOY_TOKEN", value: "Vault" }
]

const ConfigPanel: React.FC = () => {
    return (
        <Box
            sx={{
                width: "100%",
                pl: 3,
                mt: 1,
            }}
        >
            <Stack spacing={1}>
                <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 0.5 }}>
                    <svg width="9" height="9" viewBox="0 0 9 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M3.09375 1.6195C3.68721 1.46041 4.31209 1.46035 4.90558 1.61932C5.49907 1.77829 6.04026 2.09069 6.47474 2.52512C6.90922 2.95955 7.22168 3.5007 7.38072 4.09417C7.53976 4.68764 7.53977 5.31252 7.38075 5.906" stroke="white" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M6.47518 7.475C5.81877 8.13141 4.92848 8.50018 4.00018 8.50018C3.07187 8.50018 2.18159 8.13141 1.52518 7.475C0.868768 6.81859 0.5 5.92831 0.5 5C0.5 4.0717 0.868768 3.18141 1.52518 2.525" stroke="white" />
                        <path d="M7.5 8.5L0.5 1.5" stroke="white" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M7.01953 0.568001C7.35873 0.658846 7.66803 0.837397 7.91633 1.0857C8.16463 1.334 8.34319 1.6433 8.43403 1.9825" stroke="white" strokeLinecap="round" />
                    </svg>

                    <Typography sx={{
                        fontWeight: 800,
                        fontSize: "11px",
                    }}>
                        SLA, Timeout & Retry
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

            <Stack spacing={1} sx={{ mt: 2 }}>
                <Stack direction="row" alignItems="center" spacing={1} >
                    <svg width="8" height="11" viewBox="0 0 8 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M7 4H6.5V3C6.5 1.62 5.38 0.5 4 0.5C2.62 0.5 1.5 1.62 1.5 3V4H1C0.45 4 0 4.45 0 5V10C0 10.55 0.45 11 1 11H7C7.55 11 8 10.55 8 10V5C8 4.45 7.55 4 7 4ZM2.5 3C2.5 2.17 3.17 1.5 4 1.5C4.83 1.5 5.5 2.17 5.5 3V4H2.5V3ZM7 10H1V5H7V10ZM4 8.5C4.55 8.5 5 8.05 5 7.5C5 6.95 4.55 6.5 4 6.5C3.45 6.5 3 6.95 3 7.5C3 8.05 3.45 8.5 4 8.5Z" fill="white" />
                    </svg>


                    <Typography sx={{
                        fontWeight: 800,
                        fontSize: "11px",
                    }}>
                        Secrets Configuration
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
        </Box >
    );
};

export default ConfigPanel;

import React from 'react';
import {
    Typography,
    Box,
    Stack,
    Grid,
} from '@mui/material';
import { contentTypoCss, headingTypoCss } from './OverViewCard';

const WorkFlowVariables: React.FC = () => {
    const alertHeaderData = [
        { value: "Key" },
        { value: "Value" },
        { value: "Description" },
    ]
    const alertsData = [
        {
            channel: 'run_date',
            target: '{{ ds }}',
            triggers: 'Auto execution date',
        },
        {
            channel: 'Slack',
            target: '#data-alerts',
            triggers: 'Timeout, SLA Breach',
        },
        {
            channel: 'PagerDuty',
            target: 'prod_on_call',
            triggers: 'Critical Failures Only',
        },
    ];

    return (
        <Box sx={{
            width: "calc(50% - 0.5rem)", background: "#FFFFFF17", borderRadius: "8px",
            padding: "1.5rem",
        }}>
            <Stack direction="row" alignItems="center" spacing={1} mb={2}>
                <svg width="14" height="10" viewBox="0 0 14 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0.833333 8.04165C0.632639 8.04165 0.464528 7.97365 0.329 7.83765C0.193472 7.70165 0.125472 7.53354 0.125 7.33331V1.66665C0.125 1.46595 0.193 1.29784 0.329 1.16231C0.465 1.02679 0.633111 0.958785 0.833333 0.958313H12.1667C12.3674 0.958313 12.5357 1.02631 12.6717 1.16231C12.8077 1.29831 12.8755 1.46642 12.875 1.66665V3.08331C12.875 3.28401 12.807 3.45235 12.671 3.58835C12.535 3.72435 12.3669 3.79212 12.1667 3.79165C11.9664 3.79117 11.7983 3.72317 11.6623 3.58765C11.5263 3.45212 11.4583 3.28401 11.4583 3.08331V2.37498H1.54167V6.62498H7.20833C7.40903 6.62498 7.57737 6.69298 7.71338 6.82898C7.84937 6.96498 7.91714 7.13309 7.91667 7.33331C7.91619 7.53354 7.84819 7.70188 7.71267 7.83835C7.57714 7.97483 7.40903 8.04259 7.20833 8.04165H0.833333ZM10.75 7.63435V9.10415C10.75 9.30484 10.682 9.47319 10.546 9.60919C10.41 9.74519 10.2419 9.81295 10.0417 9.81248C9.84144 9.81201 9.67333 9.74401 9.53733 9.60848C9.40133 9.47295 9.33333 9.30484 9.33333 9.10415V5.91665C9.33333 5.71595 9.40133 5.54784 9.53733 5.41231C9.67333 5.27679 9.84144 5.20879 10.0417 5.20831H13.2292C13.4299 5.20831 13.5982 5.27631 13.7342 5.41231C13.8702 5.54831 13.938 5.71642 13.9375 5.91665C13.937 6.11687 13.869 6.28522 13.7335 6.42169C13.598 6.55816 13.4299 6.62592 13.2292 6.62498H11.7417L13.7958 8.66144C13.9375 8.8031 14.0083 8.97145 14.0083 9.16648C14.0083 9.36151 13.9375 9.52962 13.7958 9.67081C13.6542 9.81201 13.4861 9.88284 13.2915 9.88331C13.0969 9.88379 12.9286 9.81295 12.7865 9.67081L10.75 7.63435Z" fill="white" />
                </svg>

                <Typography sx={{
                    fontWeight: 700,
                    fontSize: "13px",
                }}>
                    Workflow Variables
                </Typography>
            </Stack>

            <Grid
                container
                sx={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(130px, 1fr))",
                    gap: 1,
                    mb: 1
                }}
            >
                {alertHeaderData?.map((e, index) => (
                    <Typography key={index} sx={headingTypoCss}>{e.value}</Typography>
                ))}

            </Grid>
            <Grid
                container
                sx={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(130px, 1fr))",
                    gap: 1
                }}
            >
                {alertsData.map((item, index) => (
                    <Grid item key={index}>
                        <Typography sx={{ ...contentTypoCss, mb: 1 }}>{item.channel}</Typography>
                        <Typography sx={{ ...contentTypoCss, mb: 1 }}>{item.target}</Typography>
                        <Typography sx={{ ...contentTypoCss, mb: 1 }}>{item.triggers}</Typography>
                    </Grid>
                ))}
            </Grid>


        </Box>
    );
};

export default WorkFlowVariables;
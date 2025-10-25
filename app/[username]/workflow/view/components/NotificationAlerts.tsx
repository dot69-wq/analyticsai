import React from 'react';
import {
    Typography,
    Box,
    Stack,
    Grid,
} from '@mui/material';
import { contentTypoCss, headingTypoCss } from './OverViewCard';

const NotificationsAlerts: React.FC = () => {
    const alertHeaderData = [
        { value: "channel" },
        { value: "target" },
        { value: "triggers" },
    ]
    const alertsData = [
        {
            channel: 'Email',
            target: 'alerts@company.com',
            triggers: 'Task Failure, SLA Breach',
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
                <svg width="14" height="16" viewBox="0 0 14 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" clipRule="evenodd" d="M5.87899 2.915C5.41324 3.041 4.97824 3.23825 4.67524 3.51125C3.84799 4.2575 3.51124 5.2685 3.51124 7.091C3.51124 8.39 2.77174 9.62 2.23924 10.4165C2.12374 10.5905 2.08774 10.7562 2.09449 10.856C2.09749 10.901 2.10799 10.922 2.11249 10.9295C2.11549 10.9348 2.12449 10.949 2.16049 10.9685C2.67949 11.246 3.46249 11.4485 4.36774 11.5767C5.23909 11.6937 6.11734 11.7516 6.99649 11.75C7.19541 11.75 7.38617 11.829 7.52682 11.9697C7.66748 12.1103 7.74649 12.3011 7.74649 12.5C7.74649 12.6989 7.66748 12.8897 7.52682 13.0303C7.38617 13.171 7.19541 13.25 6.99649 13.25C6.15049 13.25 5.13349 13.2013 4.15699 13.0625C3.19549 12.9253 2.20474 12.6927 1.45324 12.2915C0.900495 11.996 0.633495 11.4815 0.598245 10.9572C0.563745 10.463 0.730995 9.97475 0.991995 9.584C1.52974 8.7785 2.01124 7.88975 2.01124 7.091C2.01124 5.09525 2.38024 3.56075 3.67099 2.3975C4.21474 1.907 4.89799 1.62725 5.48524 1.4675C5.97768 1.33094 6.48554 1.25785 6.99649 1.25C7.19541 1.25 7.38617 1.32902 7.52682 1.46967C7.66748 1.61032 7.74649 1.80109 7.74649 2C7.74649 2.19891 7.66748 2.38968 7.52682 2.53033C7.38617 2.67098 7.19541 2.75 6.99649 2.75C6.76699 2.75 6.33949 2.789 5.87899 2.915Z" fill="white" />
                    <path fillRule="evenodd" clipRule="evenodd" d="M8.1175 2.915C8.58325 3.041 9.01825 3.23825 9.32125 3.51125C10.1485 4.2575 10.4852 5.2685 10.4852 7.091C10.4852 8.39 11.2248 9.62 11.7573 10.4165C11.8728 10.5905 11.9087 10.7562 11.902 10.856C11.9024 10.8816 11.8962 10.9069 11.884 10.9295C11.881 10.9348 11.872 10.949 11.836 10.9685C11.317 11.246 10.534 11.4485 9.62875 11.5767C8.75741 11.6937 7.87915 11.7516 7 11.75C6.80109 11.75 6.61032 11.829 6.46967 11.9697C6.32902 12.1103 6.25 12.3011 6.25 12.5C6.25 12.6989 6.32902 12.8897 6.46967 13.0303C6.61032 13.171 6.80109 13.25 7 13.25C7.846 13.25 8.86225 13.2013 9.8395 13.0625C10.801 12.9253 11.7918 12.6927 12.5433 12.2915C13.096 11.996 13.363 11.4815 13.3983 10.9572C13.4328 10.463 13.2655 9.97475 13.0045 9.584C12.4668 8.7785 11.9852 7.88975 11.9852 7.091C11.9852 5.09525 11.6163 3.56075 10.3255 2.3975C9.78175 1.907 9.0985 1.62725 8.51125 1.4675C8.01882 1.33094 7.51096 1.25785 7 1.25C6.80109 1.25 6.61032 1.32902 6.46967 1.46967C6.32902 1.61032 6.25 1.80109 6.25 2C6.25 2.19891 6.32902 2.38968 6.46967 2.53033C6.61032 2.67098 6.80109 2.75 7 2.75C7.2295 2.75 7.657 2.789 8.1175 2.915Z" fill="white" />
                    <path d="M8.98438 1.76C8.98438 2.28125 7.93738 1.7915 7.10938 1.7915C6.28138 1.7915 5.23438 2.28125 5.23438 1.75925C5.23438 1.238 5.98438 0.5 7.10938 0.5C8.23438 0.5 8.98438 1.238 8.98438 1.76Z" fill="white" />
                    <path fillRule="evenodd" clipRule="evenodd" d="M5.5 12.5C5.5 12.8978 5.65804 13.2794 5.93934 13.5607C6.22064 13.842 6.60218 14 7 14C7.39782 14 7.77936 13.842 8.06066 13.5607C8.34196 13.2794 8.5 12.8978 8.5 12.5H10C10 13.2956 9.68393 14.0587 9.12132 14.6213C8.55871 15.1839 7.79565 15.5 7 15.5C6.20435 15.5 5.44129 15.1839 4.87868 14.6213C4.31607 14.0587 4 13.2956 4 12.5H5.5Z" fill="white" />
                </svg>


                <Typography sx={{
                    fontWeight: 700,
                    fontSize: "13px",
                }}>
                    Notifications & Alerts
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

export default NotificationsAlerts;
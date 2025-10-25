import React from 'react';
import {
    Typography,
    Button,
    Box,
    Stack,
} from '@mui/material';

interface cardType {
    setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const DashboardCard = (props: cardType) => {
    const { setOpen } = props;
    return (
        <Box
            sx={{
                backgroundColor: "#2F2F2F",
                padding: "6rem 10rem",
                // maxWidth: 500,
                textAlign: "center",
                // opacity: "0.8",
                borderRadius: "10px"
            }}
        >
            <Stack spacing={0} alignItems="center">

                <Box sx={{ display: "flex", alignItems: 'center', gap: 2 }}>
                    <svg width="49" height="49" viewBox="0 0 49 49" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M6.0625 6.06439V38.4078C6.0625 39.4801 6.48845 40.5084 7.24665 41.2666C8.00484 42.0248 9.03318 42.4508 10.1054 42.4508H42.4489" stroke="#00ADED" strokeWidth="4.04293" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M38.406 18.1932L28.2987 28.3005L20.2128 20.2146L14.1484 26.279" stroke="#00ADED" strokeWidth="4.04293" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>

                    <Typography sx={{
                        fontWeight: 700,
                        fontSize: "21.69px",
                        color: "#00ADED"
                    }} >
                        Welcome to the Chart Builder !
                    </Typography>
                </Box>

                <Typography sx={{
                    fontWeight: 600,
                    fontSize: "16.57px",
                    color: "#F5f5f5",
                    my: 2
                }}>
                    No Chart Configuration Yet
                </Typography>
                <Typography sx={{
                    fontWeight: 500,
                    fontSize: "13.99px",
                    color: "#a3a3a3",
                    maxWidth: 310,
                    mb: 1

                }}>
                    Start by selecting a dataset to begin building your chart.
                </Typography>
                <Button
                    variant="contained"
                    sx={{
                        backgroundColor: "#0098D1",
                        color: "#f5f5f5",
                        mt: 2,
                        "&:hover": {
                            backgroundColor: "#009ac1",
                        },
                        textTransform: "capitalize",
                        fontWeight: 500,
                        fontSize: "12.84px",

                    }}
                    startIcon={<svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10.5551 6.27374H6.27423V10.5546H4.84727V6.27374H0.566406V4.84678H4.84727V0.565918H6.27423V4.84678H10.5551V6.27374Z" fill="white" />
                    </svg>
                    }
                    onClick={() => setOpen(true)}
                >
                    Start Building
                </Button>
            </Stack>
        </Box >
    );
};

export default DashboardCard;

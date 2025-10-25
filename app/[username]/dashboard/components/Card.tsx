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
                    <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M14.8138 6.61551V1.42626C14.8138 1.05934 14.9341 0.75769 15.1746 0.521301C15.4151 0.284912 15.7131 0.166718 16.0687 0.166718H23.5921C23.9487 0.166718 24.2447 0.284912 24.4801 0.521301C24.7154 0.75769 24.8336 1.05934 24.8346 1.42626V6.61551C24.8346 6.98345 24.7144 7.28511 24.4739 7.52047C24.2334 7.75686 23.9353 7.87505 23.5797 7.87505H16.0564C15.7008 7.87505 15.4048 7.75686 15.1684 7.52047C14.932 7.28408 14.8138 6.98243 14.8138 6.61551ZM0.167969 11.2667V1.40005C0.167969 1.05061 0.288219 0.75769 0.528719 0.521301C0.769219 0.284912 1.06727 0.166718 1.42289 0.166718H8.94622C9.30286 0.166718 9.59886 0.284912 9.83422 0.521301C10.0696 0.75769 10.1878 1.05061 10.1888 1.40005V11.2667C10.1888 11.6162 10.0686 11.9091 9.82805 12.1455C9.58755 12.3819 9.2895 12.5001 8.93389 12.5001H1.41055C1.05494 12.5001 0.758941 12.3819 0.522552 12.1455C0.286163 11.9091 0.167969 11.6162 0.167969 11.2667ZM14.8138 23.6001V13.7334C14.8138 13.3839 14.9341 13.091 15.1746 12.8546C15.4151 12.6182 15.7131 12.5001 16.0687 12.5001H23.5921C23.9487 12.5001 24.2447 12.6182 24.4801 12.8546C24.7154 13.091 24.8336 13.3839 24.8346 13.7334V23.6001C24.8346 23.9495 24.7144 24.2424 24.4739 24.4788C24.2334 24.7152 23.9353 24.8334 23.5797 24.8334H16.0564C15.7008 24.8334 15.4048 24.7152 15.1684 24.4788C14.932 24.2424 14.8138 23.9495 14.8138 23.6001ZM0.167969 23.5738V18.3846C0.167969 18.0177 0.288219 17.716 0.528719 17.4796C0.769219 17.2432 1.06727 17.1251 1.42289 17.1251H8.94622C9.30286 17.1251 9.59886 17.2432 9.83422 17.4796C10.0696 17.716 10.1878 18.0177 10.1888 18.3846V23.5738C10.1888 23.9418 10.0686 24.2434 9.82805 24.4788C9.58755 24.7152 9.2895 24.8334 8.93389 24.8334H1.41055C1.05494 24.8334 0.758941 24.7152 0.522552 24.4788C0.286163 24.2424 0.167969 23.9408 0.167969 23.5738ZM1.70964 10.9584H8.64714V1.70838H1.70964V10.9584ZM16.3555 23.2917H23.293V14.0417H16.3555V23.2917ZM16.3555 6.33338H23.293V1.70838H16.3555V6.33338ZM1.70964 23.2917H8.64714V18.6667H1.70964V23.2917Z" fill="#00ADED" />
                    </svg>

                    <Typography sx={{
                        fontWeight: 700,
                        fontSize: "21.69px",
                        color: "#00ADED"
                    }} >
                        Dashboards
                    </Typography>
                </Box>

                <Typography sx={{
                    fontWeight: 600,
                    fontSize: "16.57px",
                    color: "#F5f5f5",
                    my: 2
                }}>
                    Ready to create something powerful?
                </Typography>
                <Typography sx={{
                    fontWeight: 500,
                    fontSize: "13.99px",
                    color: "#a3a3a3",
                    maxWidth: 370,
                    mb: 1

                }}>
                    Create your first dashboard to visualize KPIs, trends, and Performance insights across teams or projects.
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
                    Create Dashboard
                </Button>
            </Stack>
        </Box >
    );
};

export default DashboardCard;

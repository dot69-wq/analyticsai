// components/TaskCard.tsx

import { Box, Typography, Chip, IconButton, Stack } from "@mui/material";

interface card {
    setOpen: React.Dispatch<React.SetStateAction<boolean>>;
    setModalMode: React.Dispatch<React.SetStateAction<string>>;
}

const TaskCard = (props: card) => {
    const { setOpen, setModalMode } = props;
    return (
        <Box>
            {/* {isTestWorkflow ? <Typography
                sx={{
                    fontWeight: 700,
                    fontSize: "10px",
                    color: index % 2 === 0 && isTestWorkflow ? "#5FBE78" : "#FF6A55",
                    textAlign: 'center',
                    mb: 1
                }}
            >{index % 2 === 0 && isTestWorkflow ? "Success" : "Failed"}  <span style={{ fontWeight: 400 }}>(1m12s)</span></Typography> : null} */}

            <Box
                sx={{
                    //"#5FBE7833" :"#FF6A5536"
                    bgcolor: "#313131",
                    color: "#fff",
                    borderRadius: "5.61px",
                    px: 2,
                    py: 1.5,
                    width: "228.2px",
                    position: "relative",
                    // "#5FBE78" "#FF6A55" 
                    border: `0.94px solid ${"#FFFFFF1C"}`,
                }}
            >
                <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
                    <Typography sx={{
                        fontWeight: 700, fontSize: "11.22px", color: "#D0D0D0"
                    }}>
                        Task 1: <span style={{
                            color: "#FFF"
                        }}></span>Extract Orders
                    </Typography>

                    <IconButton
                        size="small"
                        onClick={() => { setOpen(true); setModalMode("edit") }}
                    >
                        <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M5.41293 6.65557C5.2943 6.77421 5.20023 6.91507 5.13608 7.07009C5.07192 7.22511 5.03896 7.39125 5.03906 7.55902V9.35611H6.84737C7.18617 9.35611 7.51163 9.22143 7.75153 8.98154L13.0825 3.6478C13.2013 3.52922 13.2956 3.38835 13.36 3.23326C13.4243 3.07817 13.4575 2.91191 13.4575 2.744C13.4575 2.57609 13.4243 2.40983 13.36 2.25474C13.2956 2.09965 13.2013 1.95878 13.0825 1.84019L12.5557 1.31341C12.4371 1.19443 12.2962 1.10003 12.141 1.03562C11.9859 0.971206 11.8195 0.938049 11.6515 0.938049C11.4835 0.938049 11.3172 0.971206 11.162 1.03562C11.0069 1.10003 10.866 1.19443 10.7474 1.31341L5.41293 6.65557Z" stroke={"#A3A3A3"
                                // "#FFF"
                            } strokeWidth="1.05216" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M13.456 7.25182C13.456 10.228 13.456 11.7158 12.5315 12.6403C11.607 13.5648 10.1185 13.5648 7.14303 13.5648C4.16752 13.5648 2.67907 13.5648 1.75457 12.6403C0.830078 11.7158 0.830078 10.2273 0.830078 7.25182C0.830078 4.27632 0.830078 2.78787 1.75457 1.86337C2.67907 0.938873 4.16752 0.938873 7.14303 0.938873" stroke={

                                "#A3A3A3"} strokeWidth="1.05216" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>

                    </IconButton>
                </Box>


                <Stack direction="row" alignItems="center" spacing={1} mb={1.5} mt={.5}>
                    <Chip label="SQL" size="small" sx={{ background: "#3B5EBE80", fontWeight: 400, fontSize: "10.29px", borderRadius: "2.81px", p: "1px", height: "16.83px" }} />

                    <svg width="10" height="12" viewBox="0 0 10 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M6.37695 1.39929V3.58155C6.37695 3.72624 6.43443 3.865 6.53675 3.96732C6.63906 4.06963 6.77782 4.12711 6.92252 4.12711H9.10477" stroke={
                            // "#FFF" :
                            "#A3A3A3"} strokeWidth="1.09113" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M8.01356 11.2194H2.55792C2.26854 11.2194 1.99101 11.1045 1.78638 10.8999C1.58175 10.6952 1.4668 10.4177 1.4668 10.1283V2.49042C1.4668 2.20103 1.58175 1.9235 1.78638 1.71888C1.99101 1.51425 2.26854 1.39929 2.55792 1.39929H6.37687L9.10469 4.12711V10.1283C9.10469 10.4177 8.98973 10.6952 8.7851 10.8999C8.58048 11.1045 8.30294 11.2194 8.01356 11.2194Z" stroke={
                            //"#FFF" : 
                            "#A3A3A3"} strokeWidth="1.09113" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>

                    <Typography sx={{
                        fontWeight: 400,
                        fontSize: "11.22px",
                        //"#FFF"
                        color: "#A3A3A3"
                    }}>
                        extract_orders.sql
                    </Typography>
                </Stack>


                <Typography sx={{
                    fontWeight: 400, fontSize: "10.29px",
                    //"#FFF" 
                    color: "#A3A3A3"

                }}>
                    Timeout: 10 Min &nbsp;&nbsp; Attempts: 2
                </Typography>
            </Box>
        </Box >
    );
};

export default TaskCard;

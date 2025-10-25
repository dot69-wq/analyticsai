import { Box, Divider, Typography } from '@mui/material'
import React, { useState } from 'react'
import DashboardCard from './components/Card'
import AddTaskModal from './components/Modal';
import CreatedChart from './components/createdChart/CreatedChart';

const ChartPage = () => {
    const [open, setOpen] = useState<boolean>(false);
    const [isCreated, setIsCreated] = useState(false);

    const modalProp = {
        open,
        onClose: () => setOpen(false),
        setIsCreated
    }

    const cardProp = {
        setOpen
    }

    return (
        <Box sx={{ p: "2rem", }}>

            {isCreated ?
                <CreatedChart />
            : <Box
                sx={{
                    display: "flex",
                    backgroundColor: "#262626",
                    flexDirection: "column",
                    p: "1.5rem",
                    borderRadius: "16px",
                    height: "100%",
                    minHeight: "calc(100vh - 4rem)"
                }}
            >
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: "0.5rem" }}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M3 3V19C3 19.5304 3.21071 20.0391 3.58579 20.4142C3.96086 20.7893 4.46957 21 5 21H21" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M19 9L14 14L10 10L7 13" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>

                        <Typography sx={{
                            fontWeight: 700,
                            fontSize: "16px",
                            // mt: 0.5

                        }}>
                            Chart Builder
                        </Typography>

                    </Box>

                </Box>
                <Divider sx={{ color: "#A3A3A3" }} />
                <Box sx={{ width: "100%", height: "100%", flex: 1, display: 'flex', alignItems: "center", justifyContent: 'center' }}>
                    <DashboardCard  {...cardProp} />
                </Box>
            </Box>}


            <AddTaskModal {...modalProp} />
        </Box>
    )
}

export default ChartPage
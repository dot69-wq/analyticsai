import { Box } from '@mui/material'

import React from 'react'
import ServicesSection from './ServiceSection'


const Main = () => {
    return (
        <Box sx={{
            display: 'flex', alignItems: "center", justifyContent: "center", width: "100%", bgcolor: "#fff", flexDirection: 'column',
        }}>
            <ServicesSection />
        </Box>
    )
}

export default Main


































































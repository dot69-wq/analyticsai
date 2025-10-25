import { Box } from '@mui/material'

import React from 'react'
import SqlSection from './SqlEditor'


const Main = () => {
    return (
        <Box sx={{
            display: 'flex', alignItems: "center", justifyContent: "center", width: "100%", bgcolor: "#fff", flexDirection: 'column',
        }}>
            <SqlSection />
        </Box>
    )
}

export default Main


































































import { Box } from '@mui/material'

import React from 'react'
import AboutContent from './AboutContent'

const Main = () => {
    return (
        <Box sx={{
            display: 'flex', alignItems: "center", justifyContent: "center", width: "100%", bgcolor: "#fff", flexDirection: 'column',
        }}>
            <AboutContent />
         
        </Box>
    )
}

export default Main


































































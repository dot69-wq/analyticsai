import { Box } from '@mui/material'

import React from 'react'
import PricingContent from './PricingContent'

const Main = () => {
    return (
        <Box sx={{
            display: 'flex', alignItems: "center", justifyContent: "center", width: "100%", bgcolor: "#fff", flexDirection: 'column',
        }}>
            <PricingContent />
         
        </Box>
    )
}

export default Main


































































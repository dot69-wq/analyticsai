import { Box } from '@mui/material'

import React from 'react'
import ProductContent from './Product'


const Main = () => {
    return (
        <Box sx={{
            display: 'flex', alignItems: "center", justifyContent: "center", width: "100%", bgcolor: "#fff", flexDirection: 'column',
        }}>
            <ProductContent />
        </Box>
    )
}

export default Main


































































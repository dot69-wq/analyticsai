import { Box } from '@mui/material'

import React from 'react'
import BlogContent from './BlogContent'

const Main = () => {
    return (
        <Box sx={{
            display: 'flex', alignItems: "center", justifyContent: "center", width: "100%", bgcolor: "#fff", flexDirection: 'column',
        }}>
            <BlogContent />
         
        </Box>
    )
}

export default Main


































































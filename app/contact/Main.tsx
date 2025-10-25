import { Box } from '@mui/material'

import React from 'react'
import ContactContent from './Contact'

const Main = () => {
    return (
        <Box sx={{
            display: 'flex', alignItems: "center", justifyContent: "center", width: "100%", bgcolor: "#fff", flexDirection: 'column',
        }}>
            <ContactContent />
         
        </Box>
    )
}

export default Main


































































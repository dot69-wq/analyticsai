import { Box } from '@mui/material'

import React from 'react'
import GenAI from './components/GenAi'
import Audience from './components/Audience'
import ThreeCardsSection from './components/ThreeCardSection'
import Platform from './components/Platform'
import VideoPlayer from './components/VideoPlayer'

const Main = () => {
    return (
        <Box sx={{ display: 'flex', alignItems: "center", justifyContent: "center", width: "100%", bgcolor: "#fff", flexDirection: 'column',  }}>
            <GenAI />
            <Audience />
            <ThreeCardsSection />
            <Platform />
            <VideoPlayer />
        </Box>
    )
}

export default Main


































































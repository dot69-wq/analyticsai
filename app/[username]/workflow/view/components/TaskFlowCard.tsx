import { Stack, Box, Typography, Chip } from '@mui/material'
import React from 'react'

interface card {
    titleKey: string,
    titleValue: string,
    language: string;
    color: string;
    duration: string
}

interface cardType {
    data: card
}

const TaskFlowCard = (props: cardType) => {
    const { data } = props;
    return (
        <Stack alignItems="center" spacing={1} sx={{ position: "relative" }}>
            <Box
                sx={{
                    border: "0.94px solid #FFFFFF1C",
                    px: 2,
                    py: 2,
                    borderRadius: "5.61px",
                    background: "#313131",
                }}
            >
                <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={1} >
                    <Typography sx={{
                        fontWeight: 700,
                        fontSize: "11.22px",
                        color: "#D0D0D0"
                    }}>
                        {data?.titleKey}
                        <span style={{ color: "#FFF", marginLeft: "4px" }}>{data?.titleValue}</span>
                    </Typography>
                    <Chip label={data?.language} size="small" sx={{ background: data?.color, fontWeight: 400, fontSize: "11px", borderRadius: "2.81px", p: "2px", height: "16.83px", textAlign: "center" }} />
                </Stack>
            </Box>
            <Box sx={{ position: "absolute", top: "-2rem", left: 0 }}>
                <Typography variant="caption" sx={{
                    color: "#a3a3a3",
                    fontWeight: 500,
                    fontSize: "10px",
                }}>
                    {data?.duration}
                </Typography>
            </Box>
        </Stack >
    )
}

export default TaskFlowCard
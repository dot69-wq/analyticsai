
import { Box, Typography } from '@mui/material'
import React from 'react'
import Line from './chartType/Line';
import Bar from './chartType/Bar';
import Pie from './chartType/Pie';

interface canvasType {
  chartType: string;
}

const Canvas = (props: canvasType) => {
  const { chartType,
  } = props;
  return (
    <Box
      sx={{
        bgcolor: "#262626",
        p: 2,
        borderRadius: "16px",
        // margin: "1rem 0 1rem 1rem",
        height: "100%",
        width: "50%",
        overflowY: "auto",

      }}
    >
      <Box sx={{ display: 'flex', alignItems: "center", gap: 2 }}>

        <Typography sx={{
          fontWeight: 700,
          fontSize: "13px",
          color: "#f5f5f5",
        }}>
          Chart Preview
        </Typography>

      </Box>

      <Box>
        {chartType === "Line" && <Line />}
        {chartType === "Bar" && <Bar />}
        {chartType === "Pie" && <Pie />}

      </Box>
    </Box >
  )
}

export default Canvas
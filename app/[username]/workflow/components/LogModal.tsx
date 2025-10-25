// components/ExecutionLogModal.tsx

import {
    Box,
    Typography,
    IconButton,
    Divider,
} from "@mui/material";
import React, { useState } from "react";
import CustomEditor from "../../orchestration/Editor";

type Props = {
    onClose: () => void;
};

const ExecutionLogModal = ({ onClose }: Props) => {

    const [code, setCode] = useState<string | undefined>(`Task 2: Clean & Transform – ⚠️ Failed 
[INFO] Starting script clean_transform.py...
[INFO] Reading from /data/raw/orders.csv
[INFO] FileNotFoundError: [Errno 2] No such file or directory: '/data/raw/orders.csv'
[INFO] Transformation failed – stopping task.
[INFO] Task failed. Retrying in 10s (Attempt 1 of 2)...

Task 1: Extract Orders – ✅ Success
[INFO] Connecting to PostgreSQL_Main...
[INFO] Running query from extract_orders.sql
[INFO] SQL: SELECT * FROM orders WHERE order_date = '2025-06-14';
[INFO] Query returned: 2,341 rows
[INFO] Task completed successfully in 1m 12s`
    );

    const handleChange = (value: string | undefined) => {
        setCode(value);
    };
    return (
        <Box sx={{ bgcolor: "#313131", borderRadius: "8px", p: "2rem", mt: 3 }}>
            {/* Header */}
            <Box sx={{ position: "sticky", top: 0, zIndex: 1 }}>
                <Box display="flex" justifyContent="space-between" alignItems="center">
                    <Box display="flex" alignItems="center" gap={1}>
                        <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M4.33203 13H4.34286M4.33203 6.5H4.34286M4.33203 19.5H4.34286M8.66536 19.5H10.832M8.66536 13H10.832M8.66536 6.5H10.832M15.1654 6.5H21.6654M15.1654 13H21.6654M15.1654 19.5H21.6654" stroke="white" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <Typography sx={{
                            fontWeight: 700,
                            fontSize: "16.78px"
                        }}>
                            Test Workflow — Daily_ETL_Pipeline
                        </Typography>
                        <Typography sx={{
                            fontWeight: 700,
                            fontSize: "14.4px",
                            color: "#C2C2C2",
                            ml: 2
                        }}>
                            Start Time: <span style={{ fontWeight: 500 }}>14 Jun 2025, 08:30 AM</span> &nbsp;&nbsp;&nbsp;&nbsp; Duration: <span style={{ fontWeight: 500 }}>6m 51s</span>
                            &nbsp;&nbsp;&nbsp;&nbsp; Triggered By: <span style={{ fontWeight: 500 }}>Manual Test</span>
                        </Typography>
                    </Box>

                    <IconButton onClick={onClose} >
                        <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6.75926 19.3305L6.01172 18.583L11.9245 12.6702L6.01172 6.75743L6.75926 6.00989L12.672 11.9226L18.5848 6.00989L19.3323 6.75743L13.4196 12.6702L19.3323 18.583L18.5848 19.3305L12.672 13.4177L6.75926 19.3305Z" fill="white" />
                        </svg>

                    </IconButton>
                </Box>

                <Divider sx={{ mt: 2, mb: 3, borderColor: "#444" }} />
                {/* <Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: 1.5 }}>
                    <Chip label="Log 3" size="small" sx={{ background: "#5E5E5E", fontWeight: 400, fontSize: "10.29px", borderRadius: "2.81px", p: "1px", height: "19px" }} />
                    <Chip label="Log 2" size="small" sx={{ background: "#3F3E3E", fontWeight: 400, fontSize: "10.29px", borderRadius: "2.81px", p: "1px", height: "19px" }} />
                </Box> */}
            </Box>

            {/* Logs */}
            <Box sx={{
                height: "250px", // or use a variable, or responsive value
                position: "relative", // just in case
                flex: 1,
                ml: "-2rem",
                mt: 2
            }}>
                <CustomEditor code={code} handleChange={handleChange} color={"#313131"} />
            </Box>
        </Box>
    );
};

export default ExecutionLogModal;

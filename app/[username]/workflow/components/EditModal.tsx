// components/EditScriptModal.tsx

import {
    Box,
    Button,
    Dialog,
    DialogContent,
    IconButton,
    Typography,
} from "@mui/material";
import CustomEditor from "../../orchestration/Editor";
import { useState } from "react";

type EditScriptModalProps = {
    open: boolean;
    onClose: () => void;
};

const EditScriptModal = ({ open, onClose }: EditScriptModalProps) => {
    const [code, setCode] = useState<string | undefined>(`-- extract_orders.sql
SELECT * order_id, customer_id, order_date, total_amount
FROM * orders
WHERE * order_date = '{{ ds }}'
AND * region_code = '{{ var.value.region_code }}';`
    );

    const handleChange = (value: string | undefined) => {
        setCode(value);
    };
    return (
        <Dialog
            open={open}
            onClose={onClose}
            fullWidth
            maxWidth="md"
            BackdropProps={{
                sx: {
                    backgroundColor: 'rgba(0, 0, 0, 0.4)', // Lighter than default
                    backdropFilter: 'blur(2px)', // Optional: subtle blur
                },
            }}
            PaperProps={{
                elevation: 0,
                sx: {
                    bgcolor: "#313131",
                    boxShadow: "none",
                    '--Paper-shadow': 'none',
                    '--Paper-overlay': 'none',
                    py: 3,
                    px: 4,
                    borderRadius: "10px",
                    width: "600px",
                },
            }}
        >
            {/* Header */}
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Box display="flex" alignItems="center" gap={1}>
                    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M21.1174 13.1981V8.25463C21.1174 6.46708 21.1174 5.57277 20.8345 4.85902C20.3804 3.71131 19.4175 2.80644 18.198 2.37777C17.4399 2.11169 16.4896 2.11169 14.5902 2.11169C11.2663 2.11169 9.60443 2.11169 8.27617 2.57732C6.14335 3.32698 4.45927 4.91075 3.66211 6.92004C3.16797 8.16911 3.16797 9.73388 3.16797 12.8624V15.5495C3.16797 18.791 3.16797 20.4106 4.06333 21.5362C4.32096 21.8607 4.62187 22.144 4.96608 22.3861C6.13491 23.2097 7.80315 23.2287 11.0868 23.2287" stroke="white" strokeWidth="1.58378" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M3.16797 12.6702C3.16797 11.7369 3.53874 10.8418 4.1987 10.1818C4.85867 9.52182 5.75378 9.15105 6.68712 9.15105C7.39031 9.15105 8.21916 9.27353 8.90229 9.09087C9.20079 9.01053 9.47292 8.85314 9.69141 8.63447C9.9099 8.4158 10.0671 8.14353 10.1471 7.84496C10.3298 7.16183 10.2073 6.33298 10.2073 5.62979C10.2076 4.69663 10.5785 3.8018 11.2384 3.14206C11.8984 2.48232 12.7933 2.11169 13.7265 2.11169M15.6407 23.2287C15.0389 22.6058 12.6706 20.9481 12.6706 20.0612C12.6706 19.1742 15.04 17.5166 15.6407 16.8936M19.2032 23.2287C19.805 22.6058 22.1733 20.9481 22.1733 20.0612C22.1733 19.1742 19.8039 17.5166 19.2042 16.8936" stroke="white" strokeWidth="1.58378" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>

                    <Typography sx={{
                        fontWeight: 700,
                        fontSize: "16.78px"
                    }}>
                        Edit Script <span style={{ fontWeight: 400, }}>( Task: Extract Orders )</span>
                    </Typography>
                    <Typography color="#A3A3A3" fontSize="13.03px" fontWeight={700}>
                        File: <span style={{ fontWeight: 400 }}>extract_orders.sql</span>
                    </Typography>
                </Box>
                <IconButton onClick={onClose} >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0.759261 13.3305L0.0117188 12.583L5.92448 6.67019L0.0117188 0.75743L0.759261 0.0098877L6.67202 5.92265L12.5848 0.0098877L13.3323 0.75743L7.41957 6.67019L13.3323 12.583L12.5848 13.3305L6.67202 7.41773L0.759261 13.3305Z" fill="white" />
                    </svg>

                </IconButton>
            </Box>

            <Box display="flex" alignItems="center" gap={2}>
                <svg width="7" height="12" viewBox="0 0 7 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5.78125 0.873505L0.907731 5.74702L5.78125 10.6205" stroke="#A3A3A3" strokeWidth="1.62451" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <Typography sx={{
                    fontWeight: 400,
                    fontSize: "13.03px", color: "#A3A3A3"
                }}>
                    Back to Add Task
                </Typography>

            </Box>

            {/* Code Content */}
            <DialogContent
                sx={{
                    bgcolor: "transparent",
                    borderRadius: 1,
                    // px: 2,
                    // py: 1,
                    fontFamily: "monospace",
                    color: "#d1d1d1",
                    p: 0,
                    my: 2
                }}
            >
                {/* <Box component="pre" sx={{
                    m: 0, whiteSpace: "pre-wrap", lineHeight: 1.7,
                    fontWeight: 400,
                    fontSize: "11px"
                }}>
                    {`-- extract_orders.sql
SELECT order_id, customer_id, order_date, total_amount
FROM orders
WHERE order_date = '{{ ds }}'
AND region_code = '{{ var.value.region_code }}';`}
                </Box> */}
                <Box sx={{
                    height: "90px", // or use a variable, or responsive value
                    position: "relative", // just in case
                    flex: 1,
                    ml: "-2rem",
                    my: 1
                }}>
                    <CustomEditor code={code} handleChange={handleChange} color={"#313131"} />
                </Box>
            </DialogContent>

            <Box sx={{ display: "flex", alignItems: "center", gap: 2, mt: 1 }}>
                <Button variant='contained' sx={{
                    height: "31px",
                    borderRadius: "3px", background: "#0098D1",
                    fontWeight: 500, fontSize: "12px", color: "#F5F5F5",
                    textTransform: "capitalize"

                }}>
                    Save
                </Button>
                <Button variant='contained' onClick={onClose} sx={{
                    height: "31px", borderRadius: "3px", background: "#3C3C3C", fontWeight: 500, fontSize: "12px", color: "#F5F5F5",
                    textTransform: "capitalize", boxShadow: "none"
                }}>
                    Cancel
                </Button>
            </Box>
        </Dialog>
    );
};

export default EditScriptModal;

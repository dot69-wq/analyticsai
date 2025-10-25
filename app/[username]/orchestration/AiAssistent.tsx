import React from 'react';
import {
    Box,
    Typography,
    Paper,
    Button,
    styled
} from '@mui/material';
import { CloseOutlined } from '@mui/icons-material';

const QueryItem = styled(Paper)(({ theme }) => ({
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: theme.spacing(2),
    marginBottom: theme.spacing(2),
    borderRadius: "6px",
    gap: "0.75rem",

    background: "#FFFFFF0A"

}));

const HistoryItem = styled('div')({
    display: 'flex',
    alignItems: 'center',
    justifyContent: "space-between",
    width: "100%",
    gap: "1rem",
});

const queries = [
    { id: 1, text: 'Show me users who haven\'t logged in this month', action: 'insert' },
    { id: 2, text: 'Get top 5 products by revenue this week', action: 'insert' },
    { id: 3, text: 'List users who signed up in the last 24 hours', action: 'insert' },
];

const queryHistory = [
    { id: 1, query: 'SELECT * FROM users', date: '2025-05-18' },
    { id: 2, query: 'SELECT * FROM orders WHERE amount > 100', date: '2025-05-18' },
    { id: 3, query: 'DROP TABLE test_schema.table', date: '2025-05-18' },
];

interface type {
    setIsAiAssistent: React.Dispatch<React.SetStateAction<boolean>>;
}

const AIAssistant = (props: type) => {

    const { setIsAiAssistent } = props;

    return (
        <Box sx={{
            px: 3, py: 4, height: "calc(100vh - 2rem)", m: 2, borderRadius: "16px", bgcolor: "#262626", position: "relative"
        }}>

            <Box sx={{ display: 'flex', alignItems: "center", justifyContent: "space-between", mb: 2 }}>
                <Box sx={{ display: "flex", gap: "2rem" }}>
                    <Typography gutterBottom sx={{
                        fontWeight: 700,
                        fontSize: "16px",

                    }}>
                        AI Assistant
                    </Typography>
                    <Box sx={{}}>
                        <CloseOutlined onClick={() => setIsAiAssistent(false)} />
                    </Box>
                </Box>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M13 7L9 5.5L13 3.9985L14.5 1.52588e-05L16.0014 3.9985L20 5.5L16.0014 7L14.5 11L13 7ZM4.99997 15L0 13L4.99997 11L6.99998 6.00002L9 11L14 13L9 15L6.99998 20L4.99997 15Z" fill="#A3A3A3" />
                </svg>
            </Box>



            {/* Query Suggestions */}
            <Box sx={{ mb: 4 }}>
                {queries.map((query) => (
                    <QueryItem key={query.id} elevation={0}>
                        <Typography variant="body1" color="#FFF" sx={{
                            fontWeight: 400,
                            fontSize: "11px"

                        }}>
                            {query.text}
                        </Typography>
                        <Button
                            variant="contained"
                            sx={{
                                textTransform: 'none', bgcolor: "#00ADED", width: 28,
                                height: 21, fontSize: "11px"

                            }}

                        >
                            {query.action}
                        </Button>
                    </QueryItem>
                ))}
            </Box>

            {/* Query History Panel */}
            <Typography gutterBottom sx={{
                fontWeight: 700,
                fontSize: "16px",
                mt: 6,
                mb: 2
            }}>
                Query History Panel
            </Typography>
            <Box sx={{ py: 0 }}>
                {queryHistory.map((history) => (
                    <QueryItem key={history.id}>
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M5.04133 8.60533L9.30533 4.34133L8.83333 3.86933L5.04133 7.66133L3.14133 5.76133L2.66933 6.23333L5.04133 8.60533ZM6.002 12C5.17267 12 4.39267 11.8427 3.662 11.528C2.93178 11.2129 2.29644 10.7853 1.756 10.2453C1.21556 9.70533 0.787778 9.07067 0.472667 8.34133C0.157556 7.612 0 6.83222 0 6.002C0 5.17178 0.157556 4.39178 0.472667 3.662C0.787333 2.93178 1.21422 2.29644 1.75333 1.756C2.29244 1.21556 2.92733 0.787778 3.658 0.472667C4.38867 0.157556 5.16867 0 5.998 0C6.82733 0 7.60733 0.157556 8.338 0.472667C9.06822 0.787333 9.70356 1.21444 10.244 1.754C10.7844 2.29356 11.2122 2.92844 11.5273 3.65867C11.8424 4.38889 12 5.16867 12 5.998C12 6.82733 11.8427 7.60733 11.528 8.338C11.2133 9.06867 10.7858 9.704 10.2453 10.244C9.70489 10.784 9.07022 11.2118 8.34133 11.5273C7.61244 11.8429 6.83267 12.0004 6.002 12Z" fill="#319F43" />
                        </svg>

                        <HistoryItem>
                            <Box>
                                <Typography
                                    variant="body2"
                                    sx={{
                                        wordBreak: 'break-word',
                                        fontWeight: 400,
                                        fontSize: "11px"
                                    }}
                                >
                                    {history.query}
                                </Typography>
                                <Typography variant="caption" sx={{
                                    color: "#919191", fontWeight: 400,
                                    fontSize: "11px"
                                }}>
                                    {history.date}
                                </Typography>
                            </Box>
                            <svg width="14" height="4" viewBox="0 0 14 4" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M1.75 0.5C0.925 0.5 0.25 1.175 0.25 2C0.25 2.825 0.925 3.5 1.75 3.5C2.575 3.5 3.25 2.825 3.25 2C3.25 1.175 2.575 0.5 1.75 0.5ZM12.25 0.5C11.425 0.5 10.75 1.175 10.75 2C10.75 2.825 11.425 3.5 12.25 3.5C13.075 3.5 13.75 2.825 13.75 2C13.75 1.175 13.075 0.5 12.25 0.5ZM7 0.5C6.175 0.5 5.5 1.175 5.5 2C5.5 2.825 6.175 3.5 7 3.5C7.825 3.5 8.5 2.825 8.5 2C8.5 1.175 7.825 0.5 7 0.5Z" fill="#A3A3A3" />
                            </svg>

                        </HistoryItem>

                    </QueryItem>
                ))}
            </Box>
        </Box>
    );
};

export default AIAssistant;
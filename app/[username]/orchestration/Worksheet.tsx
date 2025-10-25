import React, { useState } from 'react';
import {
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Collapse,
    IconButton,
    Tooltip,
    Box,
} from '@mui/material';
import { ExpandLess, ExpandMore } from '@mui/icons-material';

type DatabaseItem = {
    name: string;
    icon: React.ReactNode;
    children?: DatabaseItem[];
};

const folderIcon = (
    <svg width="12" height="10" viewBox="0 0 12 10" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M1.07733 9.66666C0.770222 9.66666 0.514 9.564 0.308667 9.35866C0.103333 9.15333 0.000444444 8.89688 0 8.58933V1.41066C0 1.10355 0.102889 0.847328 0.308667 0.641995C0.514445 0.436661 0.770444 0.333773 1.07667 0.333328H4.39733L5.73067 1.66666H10.9233C11.23 1.66666 11.4862 1.76955 11.692 1.97533C11.8978 2.18111 12.0004 2.43733 12 2.744V8.59C12 8.89666 11.8973 9.15288 11.692 9.35866C11.4867 9.56444 11.2304 9.66711 10.9233 9.66666H1.07733Z" fill="#A3A3A3" />
    </svg>
);

const openFolder = (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M2.41132 13.18C2.11265 13.18 1.85843 13.0749 1.64865 12.8647C1.43887 12.6549 1.33398 12.4009 1.33398 12.1027V5.05133C1.33398 4.95667 1.36576 4.87733 1.42932 4.81333C1.49287 4.74933 1.57221 4.71756 1.66732 4.718C1.76243 4.71844 1.84176 4.75022 1.90532 4.81333C1.96887 4.87644 2.00065 4.95578 2.00065 5.05133V12.1027C2.00065 12.2222 2.0391 12.3204 2.11598 12.3973C2.19287 12.4742 2.29132 12.5127 2.41132 12.5127H12.334C12.4291 12.5127 12.5084 12.5447 12.572 12.6087C12.6355 12.6727 12.6673 12.7518 12.6673 12.846C12.6673 12.9402 12.6355 13.0196 12.572 13.084C12.5084 13.1484 12.4291 13.1802 12.334 13.1793L2.41132 13.18ZM4.41132 11.18C4.11265 11.18 3.85843 11.0749 3.64865 10.8647C3.43887 10.6549 3.33398 10.4009 3.33398 10.1027V3.07733C3.33398 2.77867 3.43887 2.52444 3.64865 2.31467C3.85843 2.10489 4.11265 2 4.41132 2H7.27132C7.41487 2 7.55443 2.02889 7.68998 2.08667C7.82554 2.14533 7.94154 2.22289 8.03798 2.31933L9.05198 3.33333H13.5907C13.8884 3.33333 14.1424 3.43822 14.3527 3.648C14.5624 3.85778 14.6673 4.112 14.6673 4.41067V10.1027C14.6673 10.4009 14.5624 10.6549 14.3527 10.8647C14.1429 11.0744 13.8887 11.1793 13.59 11.1793L4.41132 11.18ZM4.41132 10.5133H13.5907C13.7102 10.5133 13.8084 10.4747 13.8853 10.3973C13.9622 10.3204 14.0007 10.2222 14.0007 10.1027V4.41067C14.0007 4.29067 13.9622 4.19222 13.8853 4.11533C13.8084 4.03844 13.7102 4 13.5907 4H8.78398L7.45065 2.66667H4.41065C4.2911 2.66667 4.19287 2.70511 4.11598 2.782C4.0391 2.85889 4.00065 2.95733 4.00065 3.07733V10.1027C4.00065 10.2222 4.0391 10.3204 4.11598 10.3973C4.19287 10.4742 4.29132 10.5127 4.41132 10.5127" fill="#A3A3A3" />
    </svg>
);

const ThreeDotMenu = () => (
    <svg width="14" height="4" viewBox="0 0 14 4" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M1.75 0.5C0.925 0.5 0.25 1.175 0.25 2C0.25 2.825 0.925 3.5 1.75 3.5C2.575 3.5 3.25 2.825 3.25 2C3.25 1.175 2.575 0.5 1.75 0.5ZM12.25 0.5C11.425 0.5 10.75 1.175 10.75 2C10.75 2.825 11.425 3.5 12.25 3.5C13.075 3.5 13.75 2.825 13.75 2C13.75 1.175 13.075 0.5 12.25 0.5ZM7 0.5C6.175 0.5 5.5 1.175 5.5 2C5.5 2.825 6.175 3.5 7 3.5C7.825 3.5 8.5 2.825 8.5 2C8.5 1.175 7.825 0.5 7 0.5Z" fill="#A3A3A3" />
    </svg>
);

const DatabaseBrowser = () => {
    const [openCategories, setOpenCategories] = useState<Record<string, boolean>>({
        'E commerce Product Info': true,
        'Financial Dashboards': true,
    });

    const data: DatabaseItem[] = [
        {
            name: 'E commerce Product Info',
            icon: folderIcon,
            children: [
                { name: 'Orders_By_Recent', icon: openFolder },
                { name: 'UserJ', icon: openFolder },
                { name: 'Rename', icon: openFolder },
                { name: 'Reven', icon: openFolder },
                { name: 'Duplicate', icon: openFolder },
                { name: 'Produ', icon: openFolder },
                { name: 'Delete', icon: openFolder },
            ],
        },
        {
            name: 'Financial Dashboards',
            icon: folderIcon,
            children: [
                { name: 'Revenue_Summary_Q1', icon: openFolder },
                { name: 'Monthly_Subscription_Breakdown', icon: openFolder },
                { name: 'Refund_Trend_Analysis', icon: openFolder },
                { name: 'Gross_Margin_Calculation', icon: openFolder },
            ],
        },
    ];

    const handleClick = (category: string) => {
        setOpenCategories(prev => ({
            ...prev,
            [category]: !prev[category],
        }));
    };

    return (
        <List dense sx={{ width: '100%' }}>
            {data.map((category) => (
                <React.Fragment key={category.name}>
                    <ListItem
                        onClick={() => handleClick(category.name)}
                        sx={{
                            py: 0.5,
                            cursor: 'pointer',
                            '&:hover': {
                                backgroundColor: 'action.hover', // Keep for parent only
                                '& .three-dot-menu': {
                                    display: 'block',
                                }
                            },
                        }}
                    >
                        <ListItemIcon sx={{ minWidth: '32px' }}>
                            {category.icon}
                        </ListItemIcon>
                        <ListItemText
                            primary={category.name}
                            sx={{
                                "& .MuiTypography-root": {
                                    fontWeight: 400,
                                    fontSize: "12px",
                                },
                            }}
                        />

                        {category.children?.length ? (
                            openCategories[category.name] ? (
                                <ExpandLess fontSize="small" />
                            ) : (
                                <ExpandMore fontSize="small" />
                            )
                        ) : null}
                    </ListItem>

                    {category.children && (
                        <Collapse in={openCategories[category.name]} timeout="auto" unmountOnExit>
                            <List component="div" disablePadding dense>
                                {category.children.map((item) => (
                                    <ListItem
                                        key={item.name}
                                        sx={{
                                            pl: 4,
                                            py: 0.5,
                                            height: '32px', // Fixed height
                                            minHeight: '32px', // Prevents height change
                                            '&:hover': {
                                                height: '32px', // Ensures no height change
                                                minHeight: '32px',
                                                '& .three-dot-menu': {
                                                    display: 'block',
                                                }
                                            },
                                        }}
                                    >
                                        <ListItemIcon sx={{ minWidth: '32px' }}>
                                            {item.icon}
                                        </ListItemIcon>
                                        <ListItemText
                                            primary={item.name}
                                            sx={{
                                                "& .MuiTypography-root": {
                                                    fontWeight: 400,
                                                    fontSize: "12px",
                                                },
                                            }}
                                        />

                                        <Tooltip
                                            title={
                                                <Box sx={{ width: "124px" }}>
                                                    <Box
                                                        sx={{
                                                            cursor: "pointer",
                                                            fontWeight: 400,
                                                            fontSize: "11px",
                                                            lineHeight: "222%",
                                                            padding: "2px 12px",
                                                        }}
                                                    >
                                                        Rename
                                                    </Box>
                                                    <Box
                                                        sx={{
                                                            cursor: "pointer",
                                                            fontWeight: 400,
                                                            fontSize: "11px",
                                                            lineHeight: "222%",
                                                            padding: "2px 12px",
                                                        }}
                                                    >
                                                        Duplicate
                                                    </Box>
                                                    <Box
                                                        sx={{
                                                            cursor: "pointer",
                                                            fontWeight: 400,
                                                            fontSize: "11px",
                                                            lineHeight: "222%",
                                                            padding: "2px 12px",
                                                        }}
                                                    >
                                                        Delete
                                                    </Box>
                                                </Box>
                                            }
                                            placement="bottom"
                                            componentsProps={{
                                                tooltip: {
                                                    sx: {
                                                        bgcolor: '#3E3D3D',
                                                        color: '#fff',
                                                        borderRadius: '4px',
                                                        padding: 1,
                                                    }
                                                },
                                                arrow: {
                                                    sx: {
                                                        color: '#3E3D3D'
                                                    }
                                                }
                                            }}
                                        >
                                            <IconButton
                                                className="three-dot-menu"
                                                sx={{
                                                    display: 'none',
                                                    p: 0,
                                                    '&:hover': {
                                                        backgroundColor: 'transparent',
                                                    },
                                                    mb: 1.5
                                                }}
                                                onClick={() => { }}
                                            >
                                                <ThreeDotMenu />
                                            </IconButton>
                                        </Tooltip>
                                    </ListItem>
                                ))}
                            </List>
                        </Collapse>
                    )}
                </React.Fragment>
            ))}
        </List>
    );
};

export default DatabaseBrowser;
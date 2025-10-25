import { Box, Typography } from '@mui/material';
import React from 'react';
import ReactApexChart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';

interface RegionData {
    name: string;
    sales: number;
}

const SalesByRegion: React.FC = () => {
    // Sample data
    const data: RegionData[] = [
        { name: 'Central', sales: 28000 },
        { name: 'East', sales: 32000 },
        { name: 'South', sales: 20000 },
        { name: 'West', sales: 24000 },
    ];

    const chartOptions: ApexOptions = {
        chart: {
            type: 'bar',
            toolbar: {
                show: false
            },
            background: 'transparent'
        },
        plotOptions: {
            bar: {
                horizontal: false,
                borderRadius: 4,
                columnWidth: '70%',
            }
        },
        dataLabels: {
            enabled: false
        },
        stroke: {
            show: true,
            width: 2,
            colors: ['transparent']
        },
        xaxis: {
            categories: data.map(item => item.name),
            labels: {
                style: {
                    colors: '#C2C2C2'
                }
            },
            axisBorder: {
                show: true,
                color: '#6B6B6B'
            },
            axisTicks: {
                show: true,
                color: '#6B6B6B'
            }
        },
        yaxis: {
            labels: {
                style: {
                    colors: '#C2C2C2'
                },
                formatter: function (value: number) {
                    return '$' + value.toLocaleString();
                }
            },
        },
        fill: {
            opacity: 1,
            colors: ['#00ADED']
        },
        tooltip: {
            y: {
                formatter: function (val: number) {
                    return '$' + val.toLocaleString();
                }
            }
        },
        grid: {
            borderColor: '#6B6B6B',
            strokeDashArray: 3,
            xaxis: {
                lines: {
                    show: false
                }
            },
            yaxis: {
                lines: {
                    show: true
                }
            }
        }
    };

    const chartSeries: ApexAxisChartSeries = [{
        name: '',
        data: data.map(item => item.sales)
    }];

    return (
        <Box sx={{
            background: "#393939",
            minHeight: 264, 
            borderRadius: "5px",
            px: 2,
            pt: 2,
            mt: 2
        }}>
            <Box sx={{
                display: "flex", 
                alignItems: "center", 
                justifyContent: "space-between", 
                mb: 1,
            }}>
                <Typography sx={{
                    fontWeight: 400,
                    fontSize: "12px",
                    color: "#C2C2C2",
                }}>Sales by Region</Typography>

                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M15.7191 8.75321L13.5131 7.01225C13.4946 6.99773 13.4724 6.9887 13.4491 6.98621C13.4257 6.98371 13.4021 6.98784 13.381 6.99812C13.3599 7.00841 13.3421 7.02443 13.3297 7.04436C13.3173 7.06429 13.3107 7.08731 13.3108 7.11079V8.22937H9.47271V4.3913H10.593C10.6967 4.3913 10.7555 4.27028 10.6916 4.18902L8.94887 1.983C8.93733 1.96807 8.92253 1.95598 8.9056 1.94767C8.88866 1.93935 8.87005 1.93503 8.85119 1.93503C8.83232 1.93503 8.81371 1.93935 8.79677 1.94767C8.77984 1.95598 8.76504 1.96807 8.75351 1.983L7.01082 4.18902C6.9963 4.20748 6.98727 4.22965 6.98477 4.253C6.98227 4.27635 6.9864 4.29993 6.99669 4.32105C7.00697 4.34216 7.023 4.35994 7.04292 4.37237C7.06285 4.38479 7.08588 4.39135 7.10936 4.3913H8.22793V8.22937H4.38986V7.10907C4.38986 7.00533 4.26884 6.94655 4.18759 7.01052L1.98156 8.75321C1.96663 8.76474 1.95455 8.77955 1.94623 8.79648C1.93792 8.81341 1.93359 8.83203 1.93359 8.85089C1.93359 8.86976 1.93792 8.88837 1.94623 8.9053C1.95455 8.92224 1.96663 8.93704 1.98156 8.94857L4.18586 10.6913C4.26711 10.7552 4.38813 10.6982 4.38813 10.5927V9.47415H8.2262V13.3122H7.1059C7.00217 13.3122 6.94339 13.4332 7.00736 13.5145L8.75005 15.7188C8.80018 15.7828 8.897 15.7828 8.94541 15.7188L10.6881 13.5145C10.7521 13.4332 10.695 13.3122 10.5896 13.3122H9.47271V9.47415H13.3108V10.5944C13.3108 10.6982 13.4318 10.757 13.5131 10.693L15.7174 8.9503C15.7322 8.93861 15.7443 8.92372 15.7526 8.90673C15.761 8.88974 15.7654 8.8711 15.7656 8.85217C15.7657 8.83325 15.7617 8.81452 15.7536 8.79739C15.7456 8.78026 15.7338 8.76516 15.7191 8.75321Z" fill="white" />
                    </svg>
                    <svg width="19" height="18" viewBox="0 0 19 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M4.63154 7.52393C3.82013 7.52393 3.15625 8.18781 3.15625 8.99922C3.15625 9.81063 3.82013 10.4745 4.63154 10.4745C5.44296 10.4745 6.10684 9.81063 6.10684 8.99922C6.10684 8.18781 5.44296 7.52393 4.63154 7.52393ZM14.9586 7.52393C14.1472 7.52393 13.4833 8.18781 13.4833 8.99922C13.4833 9.81063 14.1472 10.4745 14.9586 10.4745C15.77 10.4745 16.4339 9.81063 16.4339 8.99922C16.4339 8.18781 15.77 7.52393 14.9586 7.52393ZM9.79507 7.52393C8.98366 7.52393 8.31978 8.18781 8.31978 8.99922C8.31978 9.81063 8.98366 10.4745 9.79507 10.4745C10.6065 10.4745 11.2704 9.81063 11.2704 8.99922C11.2704 8.18781 10.6065 7.52393 9.79507 7.52393Z" fill="white" />
                    </svg>
                </Box>
            </Box>

            <ReactApexChart 
                options={chartOptions} 
                series={chartSeries} 
                type="bar" 
                height={350}
            />
        </Box>
    );
};

export default SalesByRegion;
// components/OverviewCard.tsx
import { Box, Card, CardContent, Chip, Grid, Typography } from "@mui/material";

export const headingTypoCss = {
  fontWeight: 500,
  fontSize: "12px",
  color: "#A3A3A3"
}

export const contentTypoCss = {
  fontWeight: 400,
  fontSize: "11px",
  color: "#F5F5F5"
}

const pipelineData = [
  { label: "Name", value: "Daily_ETL_Pipeline" },
  { label: "Environment", value: "Staging" },
  { label: "Tags", value: "[ETL], [Daily], [Critical]" },
  { label: "Owner", value: "alice@company.com" },
  { label: "Created On", value: "01 June 2025" },
  { label: "Timezone", value: "UTC+05:30" },
  { label: "Manual Trigger", value: "Enabled" },
  { label: "Backfill", value: "Supported" },
  { label: "Pause on Create", value: "Disabled" },
  { label: "Max Concurrent", value: "3" },
  { label: "Description", value: "Nightly pipeline to extract & clean" },
  { label: "Last Run", value: "Success – 14 Jun 2025 @ 6:00 AM" },
  { label: "Schedule", value: "Cron → '0 6 * * *' (Runs daily at 6:00 AM)" },
  { label: "Catching Missed", value: "Enabled" }
];

const OverviewCard = () => {

  return (
    <Card sx={{
      backgroundColor: "#FFFFFF0D",
      borderRadius: "8px",
      padding: "1rem 0.5rem",
      '--Paper-shadow': 'none !important',
      '--Paper-overlay': 'none !important',
    }}>
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Box sx={{ display: "flex" }}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M15.9821 16.5188L16.4256 16.0753L14.9343 14.5832V12.3706H14.3088V14.8447L15.9821 16.5188ZM3.25 16.2451V3.24901H16.2461V9.39452C16.1036 9.34524 15.9672 9.30517 15.8367 9.2743C15.7067 9.24398 15.5724 9.21365 15.4338 9.18333V4.06126H4.06225V15.4328H9.1632C9.18324 15.5844 9.20869 15.7255 9.23955 15.856C9.27042 15.986 9.31022 16.1156 9.35896 16.2451H3.25ZM4.06225 14.6206V15.4328V4.06126V9.18333V9.12241V14.6206ZM6.09289 13.2154H9.30941C9.33919 13.0762 9.3798 12.9416 9.43125 12.8117L9.5937 12.4023H6.09289V13.2154ZM6.09289 10.1532H11.4375C11.7045 9.9658 11.9674 9.80714 12.2262 9.67718C12.485 9.54668 12.7628 9.44433 13.0596 9.37015V9.34091H6.09289V10.1532ZM6.09289 7.09097H13.4032V6.27871H6.09289V7.09097ZM14.6215 17.9646C13.7167 17.9646 12.9491 17.6492 12.3188 17.0183C11.688 16.3875 11.3725 15.6196 11.3725 14.7148C11.3725 13.8099 11.688 13.0421 12.3188 12.4112C12.9497 11.7804 13.7172 11.4652 14.6215 11.4658C15.5259 11.4663 16.2937 11.7815 16.9251 12.4112C17.5565 13.041 17.8716 13.8088 17.8706 14.7148C17.8706 15.6191 17.5554 16.3867 16.9251 17.0175C16.2937 17.6484 15.5259 17.9638 14.6215 17.9638" fill="white" />
            </svg>
            <Typography sx={{
              fontWeight: 700,
              fontSize: "13px",
              ml: 1
            }}>Overview</Typography>
          </Box>

          <Chip label={"Active"} size="small" sx={{ background: "#307F45", fontWeight: 400, fontSize: "11px", borderRadius: "2.81px", p: "2px", height: "21.83px", textAlign: "center" }} />
        </Box>

        <Grid
          container
          spacing={2}
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(130px, 1fr))",
            gap: 1
          }}
        >
          {pipelineData.map((item, index) => (
            <Grid item key={index}>
              <Typography sx={headingTypoCss}>{item.label}</Typography>
              <Typography sx={contentTypoCss}>{item.value}</Typography>
            </Grid>
          ))}
        </Grid>
      </CardContent>
    </Card >
  );
};

export default OverviewCard;

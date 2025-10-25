import React from "react";
import {
  Box,
  Typography,
  FormControlLabel,
  Checkbox,
  Radio,
  RadioGroup,
} from "@mui/material";

const NotificationsPage: React.FC = () => {
  const [pushNotification, setPushNotification] = React.useState("everything");

  const handlePushNotificationChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setPushNotification((event.target as HTMLInputElement).value);
  };

  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h6" fontWeight="medium" gutterBottom>
        Notifications
      </Typography>
      <Typography variant="body2" color="text.secondary" gutterBottom>
        We will always let you know about important changes, but you pick what
        else you want to hear about.
      </Typography>

      <Box sx={{ mt: 3, display: "flex", flexDirection: "column", gap: 3 }}>
        <Box>
          <Typography variant="body2" fontWeight="medium" gutterBottom>
            By email
          </Typography>
          <Box sx={{ mt: 2, display: "flex", flexDirection: "column", gap: 2 }}>
            <FormControlLabel
              control={
                <Checkbox
                  defaultChecked
                  sx={{
                    color: "grey.400",
                    "&.Mui-checked": {
                      color: "primary.main",
                    },
                  }}
                />
              }
              label={
                <Box>
                  <Typography variant="body2" fontWeight="medium">
                    Comments
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Get notified when someones posts a comment on a posting.
                  </Typography>
                </Box>
              }
              sx={{ alignItems: "flex-start", m: 0 }}
            />
            <FormControlLabel
              control={
                <Checkbox
                  sx={{
                    color: "grey.400",
                    "&.Mui-checked": {
                      color: "primary.main",
                    },
                  }}
                />
              }
              label={
                <Box>
                  <Typography variant="body2" fontWeight="medium">
                    Candidates
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Get notified when a candidate applies for a job.
                  </Typography>
                </Box>
              }
              sx={{ alignItems: "flex-start", m: 0 }}
            />
            <FormControlLabel
              control={
                <Checkbox
                  sx={{
                    color: "grey.400",
                    "&.Mui-checked": {
                      color: "primary.main",
                    },
                  }}
                />
              }
              label={
                <Box>
                  <Typography variant="body2" fontWeight="medium">
                    Offers
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Get notified when a candidate accepts or rejects an offer.
                  </Typography>
                </Box>
              }
              sx={{ alignItems: "flex-start", m: 0 }}
            />
          </Box>
        </Box>

        <Box>
          <Typography variant="body2" fontWeight="medium" gutterBottom>
            Push notifications
          </Typography>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            These are delivered via SMS to your mobile phone.
          </Typography>
          <RadioGroup
            value={pushNotification}
            onChange={handlePushNotificationChange}
            sx={{ mt: 2, display: "flex", flexDirection: "column", gap: 2 }}
          >
            <FormControlLabel
              value="everything"
              control={
                <Radio
                  sx={{
                    color: "grey.400",
                    "&.Mui-checked": {
                      color: "primary.main",
                    },
                  }}
                />
              }
              label={
                <Typography variant="body2" fontWeight="medium">
                  Everything
                </Typography>
              }
            />
            <FormControlLabel
              value="email"
              control={
                <Radio
                  sx={{
                    color: "grey.400",
                    "&.Mui-checked": {
                      color: "primary.main",
                    },
                  }}
                />
              }
              label={
                <Typography variant="body2" fontWeight="medium">
                  Same as email
                </Typography>
              }
            />
            <FormControlLabel
              value="nothing"
              control={
                <Radio
                  sx={{
                    color: "grey.400",
                    "&.Mui-checked": {
                      color: "primary.main",
                    },
                  }}
                />
              }
              label={
                <Typography variant="body2" fontWeight="medium">
                  No push notifications
                </Typography>
              }
            />
          </RadioGroup>
        </Box>
      </Box>
    </Box>
  );
};

export default NotificationsPage;

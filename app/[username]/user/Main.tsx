import React, { useEffect, useState } from "react";
import { Box, Button, Stepper, Step, StepLabel, Paper } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ProfilePage from "./Profile";
import PersonalInfoPage from "./PersonalInfo";
import NotificationsPage from "./Notification";
import { useDispatch } from "react-redux";
import { setCollapsed } from "@/store/slices/globalSidebarState";

const steps = ["Profile", "Personal Information", "Notifications"];

const MultiStepForm: React.FC = () => {
  const dispatch = useDispatch();
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    dispatch(setCollapsed(false));
  }, [dispatch]);

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleSave = () => {
    console.log("All data saved");
    // Handle final submission here
  };

  const getStepContent = (step: number) => {
    switch (step) {
      case 0:
        return <ProfilePage />;
      case 1:
        return <PersonalInfoPage />;
      case 2:
        return <NotificationsPage />;
      default:
        throw new Error("Unknown step");
    }
  };

  return (
    <Box sx={{ width: "100%", p: 3 }}>
      <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      <Paper elevation={3} sx={{ p: 4, position: "relative", minHeight: 500 }}>
        {getStepContent(activeStep)}

        <Box sx={{ display: "flex", justifyContent: "space-between", mt: 4 }}>
          <Button
            variant="outlined"
            onClick={handleBack}
            disabled={activeStep === 0}
            startIcon={<ArrowBackIcon />}
          >
            Back
          </Button>

          {activeStep === steps.length - 1 ? (
            <Button variant="contained" onClick={handleSave} color="primary">
              Save
            </Button>
          ) : (
            <Button
              variant="contained"
              onClick={handleNext}
              endIcon={<ArrowForwardIcon />}
            >
              Next
            </Button>
          )}
        </Box>
      </Paper>
    </Box>
  );
};

export default MultiStepForm;

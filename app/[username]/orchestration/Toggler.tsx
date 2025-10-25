"use client";
import * as React from "react";
import { styled } from "@mui/material/styles";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
import Switch, { SwitchProps } from "@mui/material/Switch";
import { Divider, TextField, useTheme } from "@mui/material";
import { ValueTypes } from "../connection/Connections";

export const IOSSwitch = styled((props: SwitchProps) => (
  <Switch focusVisibleClassName=".Mui-focusVisible" disableRipple {...props} />
))(({ theme }) => ({
  width: 36,
  height: 20,
  padding: 0,
  "& .MuiSwitch-switchBase": {
    padding: 0,
    margin: 2,
    transitionDuration: "300ms",
    "&.Mui-checked": {
      transform: "translateX(16px)",
      color: "#fff",
      "& + .MuiSwitch-track": {
        backgroundColor: "#319F43",
        opacity: 1,
        border: 0,
      },
      "&.Mui-disabled + .MuiSwitch-track": {
        opacity: 0.5,
      },
    },
    "&.Mui-focusVisible .MuiSwitch-thumb": {
      color: "#319F43",
      border: "6px solid #fff",
    },
    "&.Mui-disabled .MuiSwitch-thumb": {
      color: theme.palette.grey[100],
    },
    "&.Mui-disabled + .MuiSwitch-track": {
      opacity: 0.7,
    },
  },
  "& .MuiSwitch-thumb": {
    boxSizing: "border-box",
    width: 16,
    height: 16,
    color: theme.palette.mode === "dark" ? "#fff" : "#000",
  },
  "& .MuiSwitch-track": {
    borderRadius: 26 / 2,
    backgroundColor: theme.palette.mode === "dark" ? "#777676" : "#E9E9EA",
    opacity: 1,
    transition: theme.transitions.create(["background-color"], {
      duration: 500,
    }),
  },
}));

const defaultData = {
  label: "Random_Table",
  id: 0
}

const ToggleDB = (props: ValueTypes) => {
  const { value, setValue } = props;
  const theme = useTheme();
  const isDarkMode = theme.palette.mode === "dark";
  const [dataHeader, setDataHeader] = React.useState([defaultData]);


  const handleChange = (_: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  const addHeaderData = () => {

    setDataHeader((prev) => {
      const len = prev?.length;
      return [...prev, { label: "Random_Table", id: len }]
    })
  }

  const onTextChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, index: number) => {
    const updatedDataHeader = JSON.parse(JSON.stringify(dataHeader));
    updatedDataHeader[index].label = e.target.value;
    setDataHeader(updatedDataHeader);
  }

  return (
    <Box
      sx={{
        width: "100%",
        position: "relative",
        p: 0,
        borderRadius: 2,
      }}
    >
      <Box
        sx={{
          position: "relative",
          overflow: "hidden",
          "&::after": {
            content: '""',
            position: "absolute",
            right: 0,
            top: 0,
            bottom: 0,
            width: "40px",
            pointerEvents: "none",
            zIndex: 1,
          },
        }}
      >
        <Tabs
          value={value}
          onChange={handleChange}
          indicatorColor="primary"
          textColor="primary"
          aria-label="database tabs"
          variant="scrollable"
          scrollButtons="auto"
          allowScrollButtonsMobile
          sx={{
            minHeight: "36px",
            "& .MuiTabs-indicator": {
              backgroundColor: "#00ADED",
            },
            "& .MuiTab-root": {
              padding: "0",
              minHeight: "36px",
            },
            "& .MuiTabs-scrollButtons": {
              width: "32px",
              color: theme.palette.text.secondary,
              "&.Mui-disabled": {
                opacity: 0.3,
              },
            },
          }}
        >
          {dataHeader?.map((e, index: number) => (
            <Tab
              key={index}
              label={
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <span>
                    <TextField
                      id="standard-basic"
                      variant="standard"
                      value={e?.label}
                      sx={{
                        width: e?.label?.length ? `${Math.min(Math.max(e.label.length * 8, 40), 200)}px` : 'auto',
                        textAlign: 'center',
                      }}
                      InputProps={{
                        disableUnderline: true,
                        sx: {
                          color: value === index ? "#00ADED" : theme.palette.text.secondary,
                          fontWeight: value === index ? 700 : 500,
                          fontSize: "12px",
                          textAlign: 'center',
                          padding: 0,
                          '& .MuiInput-input': {
                            textAlign: 'center',
                            padding: 0,
                          }
                        }
                      }}
                      onChange={(e) => onTextChange(e, index)}
                    />
                  </span>
                </Box>
              }
              sx={{
                textTransform: "capitalize",
                margin: '0 8px',
                color: value === index ? "#00ADED" : theme.palette.text.secondary,
                minWidth: "fit-content",
              }}
            />
          ))}
          <Tab
            label={
              <Tab
                label={
                  <Box
                    onClick={addHeaderData}
                    sx={{
                      cursor: "pointer",
                      border: "1px solid #444",
                      color: "#ccc",
                      textTransform: "none",
                      fontSize: "0.75rem",
                      // borderRadius: 4,
                      margin: "8px 0",
                      padding: 0,
                      minWidth: 0,
                      width: 26,
                      height: 26,
                      backgroundColor: "#4F4F4F",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      "&:hover": {
                        borderColor: "#666",
                        backgroundColor: "#333",
                      },
                    }}
                  >
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M6.56641 0.849609V5.43359H11.1504V6.56641H6.56641V11.1504H5.43359V6.56641H0.849609V5.43359H5.43359V0.849609H6.56641Z" fill="#A3A3A3" stroke="#A3A3A3" strokeWidth="0.3" />
                    </svg>
                  </Box>
                }
                sx={{ minWidth: 0, margin: "0 12px" }}
              />
            }
            sx={{ minWidth: 0, margin: "0 12px" }}
          />
        </Tabs>
      </Box>
      <Divider sx={{ backgroundColor: isDarkMode ? "#404040" : "#e0e0e0", mt: "-1px", mx: "0.5rem" }} />
    </Box>
  );
};

export default ToggleDB;

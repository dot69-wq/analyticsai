"use client";
import * as React from "react";
import { styled } from "@mui/material/styles";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Switch, { SwitchProps } from "@mui/material/Switch";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { setActiveDbState } from "@/store/slices/activeDbType";
import { Divider, FormControlLabel, useTheme } from "@mui/material";
import { ValueTypes } from "./Connections";

function a11yProps(index: number) {
  return {
    id: `action-tab-${index}`,
    "aria-controls": `action-tabpanel-${index}`,
  };
}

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

const ToggleDB = (props: ValueTypes) => {
  const { value, setValue } = props;
  const dispatch = useDispatch();
  const activeDb = useSelector((state: RootState) => state.activeDb);
  const [selected, setSelected] = React.useState(false);
  const theme = useTheme();
  const isDarkMode = theme.palette.mode === "dark";

  const onDbActiveChange = () => {
    if (value === 0) {
      dispatch(
        setActiveDbState({ type: "snowflake", value: !activeDb.snowflake })
      );
    } else if (value === 1) {
      dispatch(
        setActiveDbState({ type: "postgreSql", value: !activeDb.postgreSql })
      );
    } else if (value === 2) {
      dispatch(setActiveDbState({ type: "mySql", value: !activeDb.mySql }));
    }
  };

  const toDisplayChecked = () => {
    if (
      (value === 0 && activeDb.snowflake) ||
      (value === 1 && activeDb.postgreSql) ||
      (value === 2 && activeDb.mySql)
    ) {
      setSelected(true);
    } else {
      setSelected(false);
    }
  };

  React.useEffect(() => {
    toDisplayChecked();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeDb, value]);

  const handleChange = (_: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box
      sx={{
        width: "100%",
        position: "relative",
        //backgroundColor: isDarkMode ? "#1B1B1B" : "#f5f5f5",
        p: 0,
        borderRadius: 2,
      }}
    >
      <Box
        position="static"
        color="default"
        sx={{
          flexDirection: "row",
          justifyContent: "space-between",
        }}
      >
        <Tabs
          value={value}
          onChange={handleChange}
          indicatorColor="primary"
          textColor="primary"
          aria-label="database tabs"
          sx={{
            "& .MuiTabs-indicator": {
              backgroundColor: "#00ADED",

            },
          }}
        >
          <Tab
            label={
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M17.325 11.625L15.3833 12.1417L13.7167 11.2V8.8L15.3833 7.85833L17.325 8.375L17.7583 6.76667L16.2833 6.375L16.6667 4.9L15.0583 4.46667L14.5417 6.40833L12.875 7.35L10.8333 6.15V4.26667L12.2583 2.84167L11.075 1.66667L10 2.74167L8.925 1.66667L7.74167 2.84167L9.16667 4.26667V6.15L7.08333 7.35L5.41667 6.40833L4.93333 4.46667L3.33333 4.9L3.725 6.375L2.25 6.76667L2.68333 8.375L4.625 7.85833L6.29167 8.8V11.2083L4.625 12.15L2.68333 11.6333L2.25 13.2417L3.725 13.6333L3.33333 15.1L4.94167 15.5333L5.45833 13.5917L7.125 12.65L9.16667 13.85V15.7333L7.74167 17.1583L8.925 18.3333L10 17.2583L11.075 18.3333L12.25 17.1583L10.8333 15.7333V13.85L12.9167 12.6417L14.5833 13.5833L15.1 15.525L16.6667 15.1L16.275 13.625L17.75 13.2333L17.325 11.625ZM7.91667 8.8L10 7.59167L12.0833 8.8V11.2L10 12.4083L7.91667 11.2V8.8Z"
                    fill={
                      value === 0
                        ? theme.palette.text.primary
                        : theme.palette.text.secondary
                    }
                  />
                </svg>

                <span
                  style={{
                    color:
                      value === 0
                        ? theme.palette.text.primary
                        : theme.palette.text.secondary,

                    fontWeight: 700,
                    fontSize: "12px"
                  }}
                >
                  SnowFlake
                </span>
              </Box>
            }
            {...a11yProps(0)}
            sx={{
              textTransform: "capitalize",
              //minWidth: "10rem",
              color:
                value === 0
                  ? theme.palette.text.primary
                  : theme.palette.text.secondary,
            }}
          />
          <Tab
            label={
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g clipPath="url(#clip0_128_1125)">
                    <path
                      d="M19.633 12.2692C19.6216 12.2339 19.6057 12.2002 19.5855 12.1692C19.4688 11.9497 19.1891 11.8856 18.7463 11.9767C17.368 12.26 16.8346 12.085 16.6413 11.96C17.7596 10.2533 18.6788 8.19167 19.1755 6.26833C19.4021 5.39333 19.8405 3.3325 19.2771 2.32667C19.2413 2.25759 19.1994 2.19178 19.1521 2.13C18.0771 0.758333 16.4996 0.0208326 14.5913 0.00083256C13.3455 -0.0125008 12.283 0.289166 11.9946 0.399999C11.8519 0.37348 11.7085 0.350695 11.5646 0.331666C11.2037 0.266373 10.838 0.230975 10.4713 0.225833C9.48629 0.209999 8.63546 0.445833 7.92962 0.925833C7.21629 0.658333 3.94046 -0.445001 1.91296 0.991666C0.778792 1.79417 0.257125 3.2275 0.357958 5.25333C0.392125 5.935 0.780458 8.03167 1.39379 10.04C1.77712 11.2956 2.17518 12.2906 2.58796 13.025C3.04907 13.8544 3.52518 14.3517 4.01629 14.5167C4.38963 14.64 4.96046 14.6358 5.56462 13.9092C6.08872 13.2823 6.62918 12.6693 7.18546 12.0708C7.54796 12.2667 7.94046 12.3725 8.34379 12.385V12.3883C8.27367 12.4718 8.20505 12.5566 8.13796 12.6425C7.85546 13.0008 7.79629 13.0758 6.88796 13.2633C6.62962 13.3167 5.94296 13.4575 5.93296 13.9392C5.93148 14.0354 5.95781 14.13 6.00879 14.2117C6.19796 14.5642 6.77712 14.72 6.85462 14.7392C7.96712 15.0167 8.94212 14.8158 9.66462 14.1733C9.65046 16.0325 9.72879 17.855 9.95212 18.4133C10.1363 18.8742 10.5871 20 12.0105 20C12.2188 20.0006 12.4491 19.9744 12.7013 19.9217C14.1863 19.6033 14.8313 18.9467 15.0805 17.5C15.2055 16.775 15.4155 15.1042 15.5296 14.0825C15.5438 14.0242 15.5596 13.9825 15.5771 13.9692C15.5771 13.9692 15.6355 13.9292 15.933 13.9942L15.9696 14L16.1813 14.0183L16.1938 14.0192C16.8996 14.0517 17.7863 13.9008 18.303 13.6608C18.8396 13.4108 19.8088 12.8 19.633 12.2692ZM1.97462 9.89667C1.35462 7.8675 0.992958 5.82583 0.964625 5.25417C0.873792 3.44417 1.31212 2.185 2.26629 1.51C3.79712 0.427499 6.29962 1.06 7.35629 1.40167L7.34796 1.41C5.66212 3.11167 5.70213 6.02167 5.70796 6.2C5.70796 6.26833 5.71296 6.36583 5.72129 6.5C5.74963 6.98833 5.80462 7.9 5.65962 8.93167C5.52629 9.89 5.82129 10.8283 6.47046 11.5058C6.53712 11.5758 6.60713 11.6417 6.68046 11.7033C6.39129 12.0125 5.76379 12.6975 5.09462 13.5017C4.62129 14.07 4.29463 13.9608 4.18796 13.925C3.86129 13.8167 3.51046 13.4358 3.15546 12.8233C2.75546 12.1242 2.35296 11.13 1.97629 9.89667M6.98212 14.1367C6.85551 14.1051 6.73422 14.0551 6.62213 13.9883C6.69629 13.9558 6.81963 13.9133 7.02463 13.8717C8.09462 13.6508 8.25962 13.4958 8.62046 13.0383C8.71794 12.9116 8.81995 12.7885 8.92629 12.6692C8.95348 12.6373 8.9744 12.6005 8.98796 12.5608C9.12963 12.435 9.21463 12.4692 9.35129 12.5258C9.48129 12.58 9.60796 12.7425 9.65963 12.9217C9.68462 13.0067 9.71129 13.1675 9.62212 13.2925C8.86879 14.3475 7.77046 14.3342 6.98212 14.1367ZM8.72712 10.8133L8.68379 10.93C8.57296 11.2275 8.46962 11.5042 8.40546 11.7667C7.84962 11.765 7.30796 11.5267 6.89713 11.0975C6.37379 10.5517 6.13629 9.7925 6.24463 9.01417C6.39712 7.92417 6.34129 6.975 6.31129 6.465L6.30046 6.28167C6.54712 6.06333 7.68879 5.45167 8.50296 5.63833C8.87463 5.72333 9.10129 5.97667 9.19462 6.41167C9.68213 8.665 9.25963 9.60333 8.91963 10.3583C8.85076 10.5079 8.78684 10.6596 8.72796 10.8133M14.8646 14.6233C14.8513 14.7711 14.8341 14.9367 14.813 15.12L14.6913 15.485C14.6822 15.5142 14.6771 15.5445 14.6763 15.575C14.6713 15.9708 14.6313 16.1158 14.5805 16.3C14.4977 16.5871 14.4474 16.8825 14.4305 17.1808C14.3388 18.3592 13.6988 19.0367 12.4163 19.3108C11.1538 19.5817 10.9296 18.8975 10.733 18.2933C10.7124 18.2299 10.6907 18.1668 10.668 18.1042C10.4888 17.6158 10.5096 16.9275 10.5371 15.975C10.5505 15.5075 10.5163 14.3908 10.2621 13.77C10.2655 13.5256 10.2707 13.2778 10.278 13.0267C10.278 12.9948 10.2735 12.9631 10.2646 12.9325C10.2555 12.8741 10.2432 12.8163 10.228 12.7592C10.1263 12.4025 9.87796 12.1042 9.57796 11.98C9.45963 11.9308 9.24213 11.8408 8.98046 11.9075C9.03629 11.6775 9.13296 11.4183 9.23796 11.1367L9.28212 11.0183C9.33212 10.885 9.39379 10.7475 9.45963 10.6017C9.81462 9.81167 10.3013 8.73 9.77296 6.28667C9.57546 5.37167 8.91463 4.925 7.91296 5.02833C7.31296 5.09083 6.76296 5.33333 6.48879 5.47167C6.43382 5.49955 6.37936 5.52844 6.32546 5.55833C6.40212 4.63667 6.69129 2.91333 7.77212 1.82333C7.85231 1.7424 7.93658 1.66563 8.02462 1.59333C8.06845 1.58503 8.10979 1.56678 8.14546 1.54C8.77212 1.065 9.55796 0.831666 10.4805 0.845833C10.8227 0.851388 11.1488 0.873888 11.4588 0.913333C13.0755 1.20917 14.1621 2.11917 14.8221 2.89917C15.5005 3.70083 15.868 4.50833 16.0146 4.94417C14.9121 4.8325 14.1621 5.05 13.7813 5.59417C12.9546 6.77583 14.2346 9.07083 14.8496 10.1742C14.9621 10.3758 15.0596 10.5508 15.0905 10.6242C15.2905 11.11 15.5496 11.4342 15.7388 11.6708C15.7971 11.7433 15.8538 11.8133 15.8963 11.875C15.563 11.9717 14.963 12.1942 15.0171 13.3058C14.9964 13.5325 14.9731 13.7589 14.9471 13.985C14.9088 14.1583 14.8896 14.3683 14.8646 14.6233ZM15.6055 13.2725C15.5721 12.5792 15.8305 12.5067 16.103 12.4308L16.2155 12.3967C16.2502 12.4284 16.2875 12.4571 16.3271 12.4825C16.8021 12.7958 17.6463 12.8333 18.833 12.5942C18.6646 12.7417 18.4005 12.9275 18.0388 13.095C17.6971 13.2533 17.1255 13.3725 16.583 13.3983C15.983 13.4267 15.678 13.3317 15.6055 13.2725ZM16.0805 5.54667C16.0713 5.82646 16.0421 6.10524 15.993 6.38083C15.9471 6.67917 15.8996 6.9875 15.8871 7.36167C15.8755 7.725 15.9205 8.10333 15.9646 8.47C16.0538 9.20917 16.1446 9.97 15.7921 10.7208C15.7342 10.6168 15.6819 10.5097 15.6355 10.4C15.5527 10.2248 15.4623 10.0532 15.3646 9.88583C14.8513 8.96583 13.6505 6.81083 14.2646 5.9325C14.5813 5.48 15.383 5.46083 16.0805 5.54667ZM16.2705 11.3908L16.1996 11.3017L16.1705 11.265C16.7755 10.265 16.6571 9.27583 16.5513 8.39917C16.508 8.03917 16.468 7.69917 16.478 7.38083C16.4888 7.04167 16.533 6.75167 16.5763 6.47083C16.6296 6.125 16.6846 5.7675 16.6688 5.34583C16.6805 5.29392 16.6839 5.24047 16.6788 5.1875C16.6405 4.7825 16.1788 3.5725 15.2371 2.47667C14.6234 1.75334 13.8589 1.1731 12.9971 0.776666C13.5517 0.663593 14.117 0.611617 14.683 0.621666C16.393 0.659999 17.7455 1.3 18.703 2.52417C18.7232 2.5508 18.7419 2.57863 18.7588 2.6075C19.3613 3.7375 18.5296 7.83667 16.2705 11.3908ZM8.92296 6.29417C8.90213 6.44417 8.66463 6.64667 8.40546 6.64667L8.33796 6.64167C8.16884 6.61175 8.01779 6.51771 7.91629 6.37917C7.87796 6.32917 7.81629 6.23083 7.82796 6.14167C7.83166 6.11676 7.84045 6.09288 7.85378 6.07151C7.86711 6.05015 7.88471 6.03176 7.90546 6.0175C8.00379 5.94333 8.19879 5.91583 8.41379 5.94583C8.67712 5.9825 8.94879 6.10667 8.92212 6.29417M15.5305 5.95167C15.5396 6.01833 15.4896 6.11833 15.403 6.21C15.3133 6.30784 15.1937 6.37319 15.063 6.39583L15.0005 6.4C14.7563 6.4 14.5496 6.205 14.5338 6.09083C14.5138 5.94333 14.7538 5.8325 15.0005 5.7975C15.2488 5.7625 15.5105 5.805 15.5305 5.95167Z"
                      fill={
                        value === 1
                          ? theme.palette.text.primary
                          : theme.palette.text.secondary
                      }
                    />
                  </g>
                  <defs>
                    <clipPath id="clip0_128_1125">
                      <rect
                        width="20"
                        height="20"
                        fill={
                          value === 1
                            ? theme.palette.text.primary
                            : theme.palette.text.secondary
                        }
                      />
                    </clipPath>
                  </defs>
                </svg>

                <span
                  style={{
                    color:
                      value === 1
                        ? theme.palette.text.primary
                        : theme.palette.text.secondary,
                    fontWeight: 700,
                    fontSize: "12px"
                  }}
                >
                  PostgreSql
                </span>
              </Box>
            }
            {...a11yProps(1)}
            sx={{
              textTransform: "capitalize",
              //minWidth: "10rem",
              color:
                value === 1
                  ? theme.palette.text.primary
                  : theme.palette.text.secondary,
            }}
          />
          <Tab
            label={
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M10.8336 17.5C9.64442 16.645 7.84192 14.2883 7.50025 12.5C7.09525 13.1417 6.24942 14.1667 5.83359 14.1667C4.58442 13.4267 5.35525 10.8558 5.83359 9.16667C4.50359 7.9725 3.77692 7.11834 3.75025 5.83334C0.958586 2.96667 3.38025 1.44167 5.83359 3.33334H6.66692C13.7353 3.75 12.0178 10.0583 14.1669 12.9167C16.0794 13.3517 17.2211 14.795 18.3336 15.8333C16.5953 15.6667 16.0136 15.5467 15.4169 15.8333C15.8153 17.2 17.1861 17.6667 18.3336 18.3333M7.50025 5.83334H7.50859"
                    stroke={
                      value === 2
                        ? theme.palette.text.primary
                        : theme.palette.text.secondary
                    }
                    strokeWidth="1.66667"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                <span
                  style={{
                    color:
                      value === 2
                        ? theme.palette.text.primary
                        : theme.palette.text.secondary,
                    fontWeight: 700,
                    fontSize: "12px"
                  }}
                >
                  MySql
                </span>
              </Box>
            }
            {...a11yProps(2)}
            sx={{
              textTransform: "capitalize",
              //minWidth: "10rem",
              color:
                value === 2
                  ? theme.palette.text.primary
                  : theme.palette.text.secondary,
            }}
          />
        </Tabs>
      </Box >
      <Divider sx={{ backgroundColor: isDarkMode ? "#404040" : "#e0e0e0", mt: "-1px" }} />
      <Box sx={{ display: "flex", justifyContent: "space-between", mt: 3 }}>
        <FormControlLabel
          control={
            <IOSSwitch
              checked={selected}
              onChange={onDbActiveChange}
              sx={{ ml: 1.5 }}
            />
          }
          label={
            <Typography
              sx={{
                color: theme.palette.text.primary,
                ml: 1,
                fontSize: "12px",
                fontWeight: 500,
              }}
            >
              Active Connection On
            </Typography>
          }
          sx={{ marginRight: 0 }}
        />
        <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
          <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M2.98268 14.0603H13.7224C13.8968 14.0603 14.0683 14.015 14.22 13.9289C14.3717 13.8428 14.4984 13.7188 14.5879 13.569C14.6773 13.4193 14.7263 13.2489 14.7302 13.0745C14.7341 12.9001 14.6927 12.7277 14.61 12.5741L9.24043 2.60191C8.8595 1.89487 7.84558 1.89487 7.46465 2.60191L2.0951 12.5741C2.01241 12.7277 1.97098 12.9001 1.97486 13.0745C1.97874 13.2489 2.02779 13.4193 2.11722 13.569C2.20666 13.7188 2.33342 13.8428 2.48511 13.9289C2.63681 14.015 2.80825 14.0603 2.98268 14.0603Z" stroke="#CF9E00" strokeWidth="1.00825" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M8.17004 6.1563L8.3509 10.0002L8.53144 6.15787C8.53255 6.13331 8.52865 6.10878 8.51996 6.08577C8.51127 6.06277 8.49798 6.04178 8.48091 6.02409C8.46383 6.00639 8.44333 5.99237 8.42065 5.98287C8.39797 5.97336 8.3736 5.96859 8.34901 5.96883C8.32485 5.96906 8.30098 5.97414 8.27882 5.98375C8.25665 5.99336 8.23664 6.00732 8.21996 6.02479C8.20328 6.04227 8.19027 6.06291 8.18169 6.08549C8.17312 6.10808 8.16916 6.13216 8.17004 6.1563Z" stroke="#CF9E00" strokeWidth="1.00825" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M8.35086 12.5164C8.22623 12.5164 8.10439 12.4795 8.00076 12.4102C7.89713 12.341 7.81637 12.2426 7.76867 12.1274C7.72098 12.0123 7.7085 11.8856 7.73281 11.7634C7.75713 11.6411 7.81714 11.5288 7.90527 11.4407C7.9934 11.3526 8.10568 11.2926 8.22792 11.2682C8.35016 11.2439 8.47686 11.2564 8.59201 11.3041C8.70715 11.3518 8.80557 11.4326 8.87481 11.5362C8.94405 11.6398 8.98101 11.7617 8.98101 11.8863C8.98101 12.0534 8.91462 12.2137 8.79645 12.3319C8.67827 12.4501 8.51799 12.5164 8.35086 12.5164Z" fill="#CF9E00" />
          </svg>


          <Typography
            sx={{
              color: theme.palette.text.secondary,

              fontWeight: 400,
              fontSize: "11.83px",
              mt: "2px"

            }}
          >
            Only one connection can be active at a time
          </Typography>
        </Box>
      </Box>
    </Box >
  );
};

export default ToggleDB;

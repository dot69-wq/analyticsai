import {
  Box,
  Grid,
  Typography,
  TextField,
  Button,
  useTheme,
} from "@mui/material";
import React, { useEffect, useRef, useState } from "react";
import StatusComponent from "../Status";
import ToggleDB from "../Toggler";
import { RootState } from "@/store/store";
import { useDispatch, useSelector } from "react-redux";
import { AxiosGet, AxiosPost } from "@/api";
import { showAlert } from "@/store/slices/alertSlice";
import { setDbDataState } from "@/store/slices/dbDataSlice";
import { ValueTypes } from "../Connections";
import { headerCss } from "../snowflake/MainComponent";

const defaultState = {
  host: "",
  port: "",
  database: "",
  schema: "",
  service: "",
  password: "",
};

export const ResizableComponent = (props: ValueTypes) => {
  //const today = new Date();
  // const formattedDate = today.toLocaleDateString(); // e.g., "10/25/2023" in the US

  const { value, setValue } = props;

  const dbData = useSelector((state: RootState) => state.dbData.data);
  const user = useSelector((state: RootState) => state.loginState.user);

  const dispatch = useDispatch();
  const theme = useTheme();
  const isDarkMode = theme.palette.mode === "dark";
  const [formData, setFormData] = useState(defaultState);

  const [errors, setErrors] = useState({
    host: false,
    port: false,
    database: false,
    //schema: false,
    service: false,
    password: false,
  });

  const [isDisabled, setIsDisabled] = useState(false);

  useEffect(
    () => {
      const connectionString = dbData?.filter((e) => e.type === "postgres")?.[0]
        ?.connection_string;

      const regex = /postgres:\/\/([^:]+):([^@]+)@([^:]+):(\d+)\/(.+)/;
      const match = connectionString && connectionString.match(regex);

      if (match) {
        const formDataStructure = {
          schema: "", // Extract schema
          password: match[2], // Extract password
          host: match[3], // Extract host
          port: match[4], // Extract port
          database: match[5], // Extract database
          service: match[1],
        };
        setFormData(formDataStructure);
        setIsDisabled(true);
      } else {
        setIsDisabled(false);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [Array.isArray(dbData) ? dbData : 1]
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: false }); // Clear error on input
  };

  const handleSave = async () => {
    const newErrors = {
      host: formData.host.trim() === "",
      port: formData.port.trim() === "",
      database: formData.database.trim() === "",
      // schema: formData.schema.trim() === "",
      password: formData.password.trim() === "",
      service: formData.service.trim() === "",
    };

    setErrors(newErrors);

    if (
      !newErrors.host &&
      !newErrors.port &&
      !newErrors.database &&
      // !newErrors.schema &&
      !newErrors.password &&
      !newErrors.service
    ) {
      const structureString = `postgres://${formData.service}:${formData.password}@${formData.host}:${formData.port}/${formData.database}`;
      const payload = {
        type: "postgres",
        connectionString: structureString,
      };
      try {
        await AxiosPost({
          endPoint: `/${user?.org_id}/connection/add`,
          payload,
        });

        dispatch(showAlert({ message: "Record Saved ", severity: "success" }));

        const res = await AxiosGet({
          endPoint: `/${user?.org_id}/connection/`,
        });
        dispatch(setDbDataState({ data: res?.data }));
        setIsDisabled(true);
      } catch (e) {
        console.log(`e`, e);
      }
    }
  };

  // const deletRec = async () => {
  //   try {
  //     await AxiosDelete({
  //       endPoint: "/${user?.org_id}/connection/postgres",
  //     });

  //     dispatch(showAlert({ message: "Record Deleted ", severity: "info" }));

  //     const res = await AxiosGet({ endPoint: `/${user?.org_id}/connection/` });
  //     dispatch(setDbDataState({ data: res?.data }));
  //     setFormData(defaultState);
  //   } catch (e) {
  //     console.log(`e`, e);
  //     dispatch(
  //       showAlert({ message: "Not able Deleted Record", severity: "error" })
  //     );
  //   }
  // };

  // const handleDelete = () => {
  //   dispatch(
  //     handleDialogOpen({
  //       message: "Are you sure you want to delete?",
  //       func: deletRec,
  //     })
  //   );
  // };

  const contentRef = useRef<HTMLDivElement>(null);
  const [isResizing, setIsResizing] = useState<"right" | "bottom" | null>(null);


  const initialContainerHeight = 570; // or whatever your default was
  const initialStatusHeight = 70;
  const [height, setHeight] = useState(initialContainerHeight);
  const statusRef = useRef<HTMLDivElement>(null);

  const handleResizeBottom = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setIsResizing("bottom");

    const startY = e.clientY;
    const startHeight = height; // assuming 'height' is from a ref or state

    const onMouseMove = (moveEvent: MouseEvent) => {
      const deltaY = moveEvent.clientY - startY;
      const newContainerHeight = Math.max(200, startHeight + deltaY);
      setHeight(newContainerHeight);

      if (statusRef.current) {
        const newStatusHeight = Math.max(
          initialStatusHeight,
          newContainerHeight - (initialContainerHeight - initialStatusHeight)
        );
        statusRef.current.style.height = `${newStatusHeight}px`;
      }
    };
    const onMouseUp = () => {
      setIsResizing(null);
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseup", onMouseUp);
    };

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);
  };

  return (
    <Box
      ref={contentRef}
      sx={{
        position: "relative",
        padding: { xs: 2, sm: 3, md: 4 },
        bgcolor: isDarkMode ? "#262626" : "#F5F5F5",
        borderRadius: "16px",
        mt: { xs: 2, sm: 4 },
        mx: { xs: 1, sm: 2 },
        boxShadow: isDarkMode
          ? "none"
          : "rgba(100, 100, 111, 0.2) 0px 7px 29px 0px",
        minWidth: { xs: "100%", sm: 300 },
        overflowY: "auto",
        overflow: "visible",
        transition: isResizing ? "none" : "all 0.2s ease",
        width: { xs: "calc(100% - 16px)", sm: "auto" },
        height: height, // Add this
        minHeight: height,

        scrollbarWidth: "thin", // For Firefox
        "&::-webkit-scrollbar": {
          width: "7px",
          height: "7px",
        },
        "&::-webkit-scrollbar-thumb": {
          backgroundColor: isDarkMode ? "#555" : "#ccc",
          borderRadius: "4px",
          visibility: "hidden", // Initially hidden
        },
        "&:hover::-webkit-scrollbar-thumb": {
          visibility: "visible", // Show on container hover
        },
        // Track styling
        "&::-webkit-scrollbar-track": {
          backgroundColor: "transparent",
          borderRadius: "4px",
        },
      }}
    >
      <Box
        sx={{
          height: "100%",
          overflow: "auto",
          scrollbarWidth: "thin",
          "&::-webkit-scrollbar": {
            width: "7px",
            height: "7px",
          },
          "&::-webkit-scrollbar-thumb": {
            backgroundColor: isDarkMode ? "#555" : "#ccc",
            borderRadius: "4px",
            visibility: "hidden",
          },
          "&:hover::-webkit-scrollbar-thumb": {
            visibility: "visible",
          },
          "&::-webkit-scrollbar-track": {
            backgroundColor: "transparent",
            borderRadius: "4px",
          },
        }}
      >
        <Box sx={{ display: "grid", placeItems: "center", mb: 3 }}>
          <ToggleDB value={value} setValue={setValue} />
        </Box>

        <Grid container spacing={2} sx={{}}>
          <Grid item xs={6}>
            <Box sx={{ mb: 1 }}>
              <Typography
                sx={{
                  ...headerCss,
                  color: theme.palette.text.secondary,
                  mb: 1,
                }}
              >
                Host Address
              </Typography>

              <TextField
                fullWidth
                variant="outlined"
                value={formData?.host || ""}
                disabled={isDisabled}
                onChange={handleChange}
                name="host"
                error={errors.host}
                // helperText={errors.host ? "host is required" : ""}
                placeholder="Your Host Address"
                autoComplete="off"
                InputProps={{
                  disableUnderline: true,
                  style: {
                    backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                    color: theme.palette.text.primary,
                    borderRadius: "3px",
                    height: "36px",
                    border: errors.host ? "1px solid #FF6A55" : "none",
                  },
                }}
                sx={{
                  input: {
                    color: theme.palette.text.primary,
                    fontSize: "12px",
                  },
                  "& .MuiFilledInput-input": {
                    padding: { xs: "3px 12px", sm: "3px 15px" },
                  },
                  "& .MuiInputBase-root": {
                    height: { xs: "32px", sm: "36px" },
                  },
                  "&::placeholder": {
                    color: isDarkMode ? "#a0a0a0" : "#606060",
                    fontSize: "12px",
                  },
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "4px",
                    backgroundColor: isDarkMode
                      ? "#404040"
                      : "#e0e0e0",
                    "&:hover fieldset": {
                      border: "none",
                    },
                    "& fieldset": {
                      border: "none", // This removes the border completely
                    },
                    "&.Mui-focused fieldset": {
                      border: "none",
                    },
                    "& .MuiInputBase-input::placeholder": {
                      fontSize: "12px",
                      color: errors.host ? "#FF6A55" : undefined, // Red when error, default otherwise
                      opacity: errors.host ? 1 : 0.6, // Make it more visible when error
                    },
                  },
                }}
              />
            </Box>
          </Grid>
          <Grid item xs={6}>
            <Box sx={{ mb: 1 }}>
              <Typography
                sx={{
                  ...headerCss,
                  color: theme.palette.text.secondary,
                  mb: 1,
                }}
              >
                Port
              </Typography>

              <TextField
                fullWidth
                variant="outlined"
                value={formData?.port || ""}
                disabled={isDisabled}
                onChange={handleChange}
                name="port"
                error={errors.port}
                // helperText={errors.port ? "port is required" : ""}
                placeholder="Your Port"
                autoComplete="off"
                InputProps={{
                  disableUnderline: true,
                  style: {
                    backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                    color: theme.palette.text.primary,
                    borderRadius: "3px",
                    height: "36px",
                    border: errors.port ? "1px solid #FF6A55" : "none",
                  },
                }}
                sx={{
                  input: {
                    color: theme.palette.text.primary,
                    fontSize: "12px",
                  },
                  "& .MuiFilledInput-input": {
                    padding: { xs: "3px 12px", sm: "3px 15px" },
                  },
                  "& .MuiInputBase-root": {
                    height: { xs: "32px", sm: "36px" },
                  },
                  "&::placeholder": {
                    color: isDarkMode ? "#a0a0a0" : "#606060",
                    fontSize: "12px",
                  },
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "4px",
                    backgroundColor: isDarkMode
                      ? "#404040"
                      : "#e0e0e0",
                    "&:hover fieldset": {
                      border: "none",
                    },
                    "& fieldset": {
                      border: "none", // This removes the border completely
                    },
                    "&.Mui-focused fieldset": {
                      border: "none",
                    },
                    "& .MuiInputBase-input::placeholder": {
                      fontSize: "12px",
                      color: errors.port ? "#FF6A55" : undefined, // Red when error, default otherwise
                      opacity: errors.port ? 1 : 0.6, // Make it more visible when error
                    },
                  },
                }}
              />
            </Box>
          </Grid>

          <Grid item xs={6}>
            <Box sx={{ mb: 1 }}>
              <Typography
                sx={{
                  ...headerCss,
                  color: theme.palette.text.secondary,
                  mb: 1,
                }}
              >
                Database Name
              </Typography>

              <TextField
                fullWidth
                variant="outlined"
                value={formData?.database || ""}
                disabled={isDisabled}
                onChange={handleChange}
                name="database"
                error={errors.database}
                // helperText={errors.database ? "database is required" : ""}
                placeholder="Your Database Name"
                autoComplete="off"
                InputProps={{
                  disableUnderline: true,
                  style: {
                    backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                    color: theme.palette.text.primary,
                    borderRadius: "3px",
                    height: "36px",
                    border: errors.database ? "1px solid #FF6A55" : "none",
                  },
                }}
                sx={{
                  input: {
                    color: theme.palette.text.primary,
                    fontSize: "12px",
                  },
                  "& .MuiFilledInput-input": {
                    padding: { xs: "3px 12px", sm: "3px 15px" },
                  },
                  "& .MuiInputBase-root": {
                    height: { xs: "32px", sm: "36px" },
                  },
                  "&::placeholder": {
                    color: isDarkMode ? "#a0a0a0" : "#606060",
                    fontSize: "12px",
                  },
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "4px",
                    backgroundColor: isDarkMode
                      ? "#404040"
                      : "#e0e0e0",
                    "&:hover fieldset": {
                      border: "none",
                    },
                    "& fieldset": {
                      border: "none", // This removes the border completely
                    },
                    "&.Mui-focused fieldset": {
                      border: "none",
                    },
                    "& .MuiInputBase-input::placeholder": {
                      fontSize: "12px",
                      color: errors.database ? "#FF6A55" : undefined, // Red when error, default otherwise
                      opacity: errors.database ? 1 : 0.6, // Make it more visible when error
                    },
                  },
                }}
              />
            </Box>
          </Grid>
          <Grid item xs={3}>
            <Box sx={{ mb: 1 }}>
              <Typography
                sx={{
                  ...headerCss,
                  color: theme.palette.text.secondary,
                  mb: 1,
                }}
              >
                Username
              </Typography>

              <TextField
                fullWidth
                variant="outlined"
                value={formData?.service || ""}
                disabled={isDisabled}
                onChange={handleChange}
                name="service"
                error={errors.service}
                // helperText={errors.service ? "service is required" : ""}
                placeholder="Username"
                autoComplete="off"
                InputProps={{
                  disableUnderline: true,
                  style: {
                    backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                    color: theme.palette.text.primary,
                    borderRadius: "3px",
                    height: "36px",
                    border: errors.service ? "1px solid #FF6A55" : "none",
                  },
                }}
                sx={{
                  input: {
                    color: theme.palette.text.primary,
                    fontSize: "12px",
                  },
                  "& .MuiFilledInput-input": {
                    padding: { xs: "3px 12px", sm: "3px 15px" },
                  },
                  "& .MuiInputBase-root": {
                    height: { xs: "32px", sm: "36px" },
                  },
                  "&::placeholder": {
                    color: isDarkMode ? "#a0a0a0" : "#606060",
                    fontSize: "12px",
                  },
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "4px",
                    backgroundColor: isDarkMode
                      ? "#404040"
                      : "#e0e0e0",
                    "&:hover fieldset": {
                      border: "none",
                    },
                    "& fieldset": {
                      border: "none", // This removes the border completely
                    },
                    "&.Mui-focused fieldset": {
                      border: "none",
                    },
                    "& .MuiInputBase-input::placeholder": {
                      fontSize: "12px",
                      color: errors.service ? "#FF6A55" : undefined, // Red when error, default otherwise
                      opacity: errors.service ? 1 : 0.6, // Make it more visible when error
                    },
                  },
                }}
              />
            </Box>
          </Grid>
          <Grid item xs={3}>
            <Box sx={{ mb: 1 }}>
              <Typography
                sx={{
                  ...headerCss,
                  color: theme.palette.text.secondary,
                  mb: 1,
                }}
              >
                Password
              </Typography>

              <TextField
                fullWidth
                type="password"
                variant="outlined"
                value={formData?.password || ""}
                disabled={isDisabled}
                onChange={handleChange}
                name="password"
                error={errors.password}
                // helperText={errors.password ? "password is required" : ""}
                placeholder="Password"
                autoComplete="off"
                InputProps={{
                  disableUnderline: true,
                  style: {
                    backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                    color: theme.palette.text.primary,
                    borderRadius: "3px",
                    height: "36px",

                    border: errors.password ? "1px solid #FF6A55" : "none",
                  },
                }}
                sx={{
                  input: {
                    color: theme.palette.text.primary,
                    fontSize: "12px",
                  },
                  "& .MuiFilledInput-input": {
                    padding: { xs: "3px 12px", sm: "3px 15px" },
                  },
                  "& .MuiInputBase-root": {
                    height: { xs: "32px", sm: "36px" },
                  },
                  "&::placeholder": {
                    color: isDarkMode ? "#a0a0a0" : "#606060",
                    fontSize: "12px",
                  },
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "4px",
                    backgroundColor: isDarkMode
                      ? "#404040"
                      : "#e0e0e0",
                    "&:hover fieldset": {
                      border: "none",
                    },
                    "& fieldset": {
                      border: "none", // This removes the border completely
                    },
                    "&.Mui-focused fieldset": {
                      border: "none",
                    },
                    "& .MuiInputBase-input::placeholder": {
                      fontSize: "12px",
                      color: errors.password ? "#FF6A55" : undefined, // Red when error, default otherwise
                      opacity: errors.password ? 1 : 0.6, // Make it more visible when error
                    },
                  },
                }}
              />
            </Box>
          </Grid>
          <Grid item xs={3}>
            <Box sx={{ mb: 1 }}>
              <Typography
                sx={{
                  ...headerCss,
                  color: theme.palette.text.secondary,
                  mb: 1,
                }}
              >
                Account Identifier
              </Typography>

              <TextField
                fullWidth
                variant="outlined"
                placeholder="Account Identifier"
                autoComplete="off"
                InputProps={{
                  disableUnderline: true,
                  style: {
                    backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                    color: theme.palette.text.primary,
                    borderRadius: "3px",
                    height: "36px",
                  },
                }}
                sx={{
                  input: {
                    color: theme.palette.text.primary,
                    fontSize: "12px",
                  },
                  "& .MuiFilledInput-input": {
                    padding: { xs: "3px 12px", sm: "3px 15px" },
                  },
                  "& .MuiInputBase-root": {
                    height: { xs: "32px", sm: "36px" },
                  },
                  "&::placeholder": {
                    color: isDarkMode ? "#a0a0a0" : "#606060",
                    fontSize: "12px",
                  },
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "4px",
                    backgroundColor: isDarkMode
                      ? "#404040"
                      : "#e0e0e0",
                    "&:hover fieldset": {
                      border: "none",
                    },
                    "& fieldset": {
                      border: "none", // This removes the border completely
                    },
                    "&.Mui-focused fieldset": {
                      border: "none",
                    },
                  },
                }}
              />
            </Box>
          </Grid>
          <Grid item xs={3}>
            <Box sx={{ mb: 1 }}>
              <Typography
                sx={{
                  ...headerCss,
                  color: theme.palette.text.secondary,
                  mb: 1,
                }}
              >
                Database Schema
              </Typography>

              <TextField
                fullWidth
                variant="outlined"
                value={formData?.schema || ""}
                disabled={isDisabled}
                onChange={handleChange}
                name="schema"
                placeholder="Database Schema Name"
                autoComplete="off"
                InputProps={{
                  disableUnderline: true,
                  style: {
                    backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                    color: theme.palette.text.primary,
                    borderRadius: "3px",
                    height: "36px",
                  },
                }}
                sx={{
                  input: {
                    color: theme.palette.text.primary,
                    fontSize: "12px",
                  },
                  "& .MuiFilledInput-input": {
                    padding: { xs: "3px 12px", sm: "3px 15px" },
                  },
                  "& .MuiInputBase-root": {
                    height: { xs: "32px", sm: "36px" },
                  },
                  "&::placeholder": {
                    color: isDarkMode ? "#a0a0a0" : "#606060",
                    fontSize: "12px",
                  },
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "4px",
                    backgroundColor: isDarkMode
                      ? "#404040"
                      : "#e0e0e0",
                    "&:hover fieldset": {
                      border: "none",
                    },
                    "& fieldset": {
                      border: "none", // This removes the border completely
                    },
                    "&.Mui-focused fieldset": {
                      border: "none",
                    },
                  },
                }}
              />
            </Box>
          </Grid>
          <Grid item xs={3}>
            <Box sx={{ mb: 1 }}>
              <Typography
                sx={{
                  ...headerCss,
                  color: theme.palette.text.secondary,
                  mb: 1,
                }}
              >
                Role
              </Typography>

              <TextField
                fullWidth
                variant="outlined"
                placeholder="Select Role"
                autoComplete="off"
                InputProps={{
                  disableUnderline: true,
                  style: {
                    backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                    color: theme.palette.text.primary,
                    borderRadius: "3px",
                    height: "36px",
                  },
                }}
                sx={{
                  input: {
                    color: theme.palette.text.primary,
                    fontSize: "12px",
                  },
                  "& .MuiFilledInput-input": {
                    padding: { xs: "3px 12px", sm: "3px 15px" },
                  },
                  "& .MuiInputBase-root": {
                    height: { xs: "32px", sm: "36px" },
                  },
                  "&::placeholder": {
                    color: isDarkMode ? "#a0a0a0" : "#606060",
                    fontSize: "12px",
                  },
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "4px",
                    backgroundColor: isDarkMode
                      ? "#404040"
                      : "#e0e0e0",
                    "&:hover fieldset": {
                      border: "none",
                    },
                    "& fieldset": {
                      border: "none", // This removes the border completely
                    },
                    "&.Mui-focused fieldset": {
                      border: "none",
                    },
                  },
                }}
              />
            </Box>
          </Grid>
          <Grid item xs={3}>
            <Box sx={{ mb: 1 }}>
              <Typography
                sx={{
                  ...headerCss,
                  color: theme.palette.text.secondary,
                  mb: 1,
                }}
              >
                Auth Method
              </Typography>

              <TextField
                fullWidth
                variant="outlined"
                placeholder="Select Auth Method"
                autoComplete="off"
                InputProps={{
                  disableUnderline: true,
                  style: {
                    backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                    color: theme.palette.text.primary,
                    borderRadius: "3px",
                    height: "36px",
                  },
                }}
                sx={{
                  input: {
                    color: theme.palette.text.primary,
                    fontSize: "12px",
                  },
                  "& .MuiFilledInput-input": {
                    padding: { xs: "3px 12px", sm: "3px 15px" },
                  },
                  "& .MuiInputBase-root": {
                    height: { xs: "32px", sm: "36px" },
                  },
                  "&::placeholder": {
                    color: isDarkMode ? "#a0a0a0" : "#606060",
                    fontSize: "12px",
                  },
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "4px",
                    backgroundColor: isDarkMode
                      ? "#404040"
                      : "#e0e0e0",
                    "&:hover fieldset": {
                      border: "none",
                    },
                    "& fieldset": {
                      border: "none", // This removes the border completely
                    },
                    "&.Mui-focused fieldset": {
                      border: "none",
                    },
                  },
                }}
              />
            </Box>
          </Grid>
        </Grid>

        <Box sx={{ display: "flex", mt: 2, gap: { xs: 2 } }}>
          <Button
            variant="contained"
            sx={{
              textTransform: "capitalize",
              bgcolor: "#0098D1",

              "&:hover": {
                bgcolor: isDarkMode ? "#015a7a" : "#0280b3",
              },
              width: "83px",
              height: "31px",

              fontWeight: 500,
              fontSize: "12px"
            }}
          >
            Test
          </Button>
          <Button
            variant="outlined"
            sx={{
              textTransform: "capitalize",
              color: theme.palette.text.primary,
              borderColor: isDarkMode ? "#0098D1" : "#e0e0e0",
              backgroundColor: isDarkMode ? "#262626" : "#e0e0e0",
              "&:hover": {
                borderColor: isDarkMode ? "#505050" : "#d0d0d0",
                backgroundColor: isDarkMode ? "#505050" : "#d0d0d0",
              },
              width: "83px",
              height: "31px",
              border: "1px solid #0098D1",

              fontWeight: 500,
              fontSize: "12px"
            }}
            onClick={handleSave}
          >
            Save
          </Button>
          {/* <Button
          variant="outlined"
          sx={{
            textTransform: "capitalize",
            color: theme.palette.text.primary,
            borderColor: isDarkMode ? "#0098D1" : "#e0e0e0",
            backgroundColor: isDarkMode ? "#262626" : "#e0e0e0",
            "&:hover": {
              borderColor: isDarkMode ? "#505050" : "#d0d0d0",
              backgroundColor: isDarkMode ? "#505050" : "#d0d0d0",
            },
            width: "83px",
            height: "31px",
          }}
          onClick={() => setIsDisabled(false)}
        >
          Edit
        </Button> */}
        </Box>

        <StatusComponent ref={statusRef} />
      </Box>

      {/* Bottom resize handle */}
      <Box
        component="button"
        sx={{
          position: "absolute",
          bottom: "-1rem",
          cursor: "ns-resize",
          background: "transparent",
          border: "none",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          left: "50%",
          transform: "translateX(-50%)",
        }}
        onMouseDown={handleResizeBottom}
      >
        <svg
          width="16"
          height="7"
          viewBox="0 0 16 7"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4.365 3.38399L11.615 3.38399L8 6.86499L4.365 3.38399ZM6.99394e-08 0.99999L8.18643e-08 -9.72754e-06L16 -9.53674e-06L16 0.99999L6.99394e-08 0.99999Z"
            fill="#A3A3A3"
          />
        </svg>
      </Box>
    </Box>
  );
};

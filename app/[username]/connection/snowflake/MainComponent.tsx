import {
  Box,
  Grid,
  Typography,
  TextField,
  Button,
  useTheme,
} from "@mui/material";
import { motion } from "framer-motion";
import React, { useEffect, useRef, useState } from "react";
import StatusComponent from "../Status";
import ToggleDB from "../Toggler";
import { RootState } from "@/store/store";
import { useDispatch, useSelector } from "react-redux";
import { AxiosGet, AxiosPost } from "@/api";
import { showAlert } from "@/store/slices/alertSlice";
import { setDbDataState } from "@/store/slices/dbDataSlice";
import { ValueTypes } from "../Connections";

const defaultState = {
  account: "",
  database: "",
  schema: "",
  service: "",
  password: "",
  warehouse: "",
};

// Animation variant
const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      damping: 12,
      stiffness: 100,
    },
  },
};

const buttonVariants = {
  hover: {
    scale: 1.05,
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 10,
    },
  },
  tap: {
    scale: 0.95,
  },
};

export const headerCss = {
  fontWeight: 500,
  fontSize: "12px"

}

export const ResizableComponent = (props: ValueTypes) => {
  const { value, setValue } = props;
  const dbData = useSelector((state: RootState) => state.dbData.data);
  const user = useSelector((state: RootState) => state.loginState.user);
  const dispatch = useDispatch();
  const theme = useTheme();
  const isDarkMode = theme.palette.mode === "dark";

  const [formData, setFormData] = useState(defaultState);
  const [errors, setErrors] = useState({
    account: false,
    database: false,
    schema: false,
    service: false,
    password: false,
  });
  const [isDisabled, setIsDisabled] = useState(false);

  useEffect(() => {
    const connectionString = dbData?.filter((e) => e.type === "snowflake")?.[0]
      ?.connection_string;

    const regex = /snowflake:\/\/([^:]+):([^@]+)@([^:]+):([^/]+)\/(.+)/;
    const match = connectionString && connectionString.match(regex);

    if (match) {
      const formDataStructure = {
        service: match[1],
        password: match[2],
        account: match[3],
        schema: match[4],
        database: match[5],
        warehouse: "",
      };
      setFormData(formDataStructure);
      setIsDisabled(true);
    } else {
      setIsDisabled(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [Array.isArray(dbData) ? dbData : 1]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: false });
  };

  const handleSave = async () => {
    const newErrors = {
      account: formData.account.trim() === "",
      database: formData.database.trim() === "",
      schema: formData.schema.trim() === "",
      password: formData.password.trim() === "",
      service: formData.service.trim() === "",
    };

    setErrors(newErrors);

    if (
      !newErrors.account &&
      !newErrors.database &&
      !newErrors.schema &&
      !newErrors.password &&
      !newErrors.service
    ) {
      const structureString = `snowflake://${formData.service}:${formData.password}@${formData.account}:${formData.schema}/${formData.database}`;
      const payload = {
        type: "snowflake",
        connectionString: structureString,
      };
      try {
        await AxiosPost({
          endPoint: `/${user?.org_id}/connection/add`,
          payload,
        });

        dispatch(showAlert({ message: "Record Saved ", severity: "success" }));
        setIsDisabled(true);
        const res = await AxiosGet({
          endPoint: `/${user?.org_id}/connection/`,
        });
        dispatch(setDbDataState({ data: res?.data }));
      } catch (e) {
        console.log(`e`, e);
      }
    }
  };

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
        ml: { xs: 1, sm: 2 },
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
        <Box
          sx={{
            display: "grid",
            placeItems: "center",
            mb: { xs: 2, sm: 3 },
          }}
        >
          <ToggleDB value={value} setValue={setValue} />
        </Box>

        <Grid container spacing={{ xs: 1, sm: 2 }}>
          {/* Account Name */}
          <Grid item xs={12} sm={6}>
            <motion.div variants={itemVariants}>
              <Box sx={{ mb: 1 }}>
                <Typography
                  sx={{
                    color: theme.palette.text.secondary,
                    mb: 1,

                    ...headerCss

                  }}
                >
                  Account Name
                </Typography>
                <TextField
                  fullWidth
                  variant="outlined"
                  name="account"
                  value={formData?.account || ""}
                  onChange={handleChange}
                  error={errors.account}
                  // helperText={errors.account ? "account is required" : ""}
                  disabled={isDisabled}
                  placeholder="Your Account Name"
                  autoComplete="off"
                  InputProps={{
                    disableUnderline: true,
                    style: {
                      backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                      color: theme.palette.text.primary,
                      borderRadius: "3px",
                      // height: { xs: "32px", sm: "36px" },

                      border: errors.account ? "1px solid #FF6A55" : "none", // Add red border when there's an error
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
                        color: errors.account ? "#FF6A55" : undefined, // Red when error, default otherwise
                        opacity: errors.account ? 1 : 0.6, // Make it more visible when error
                      },
                    },
                  }}
                />
              </Box>
            </motion.div>
          </Grid>

          {/* Database Name */}
          <Grid item xs={12} sm={6}>
            <motion.div variants={itemVariants}>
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
                  name="database"
                  value={formData?.database || ""}
                  onChange={handleChange}
                  error={errors.database}
                  // helperText={errors.database ? "database is required" : ""}
                  disabled={isDisabled}
                  placeholder="Your Database Name"
                  autoComplete="off"
                  InputProps={{
                    disableUnderline: true,
                    style: {
                      backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                      color: theme.palette.text.primary,
                      borderRadius: "3px",

                      border: errors.database ? "1px solid #FF6A55" : "none", // Add red border when there's an error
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
            </motion.div>
          </Grid>

          {/* Schema Name */}
          <Grid item xs={12} sm={6}>
            <motion.div variants={itemVariants}>
              <Box sx={{ mb: 1 }}>
                <Typography
                  sx={{
                    ...headerCss,
                    color: theme.palette.text.secondary,
                    mb: 1,
                  }}
                >
                  Schema Name
                </Typography>
                <TextField
                  fullWidth
                  variant="outlined"
                  name="schema"
                  value={formData?.schema || ""}
                  onChange={handleChange}
                  error={errors.schema}
                  // helperText={errors.schema ? "schema is required" : ""}
                  disabled={isDisabled}
                  placeholder="Your Schema Name"
                  autoComplete="off"
                  InputProps={{
                    disableUnderline: true,
                    style: {
                      backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                      color: theme.palette.text.primary,
                      borderRadius: "3px",
                      border: errors.schema ? "1px solid #FF6A55" : "none",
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
                        color: errors.schema ? "#FF6A55" : undefined, // Red when error, default otherwise
                        opacity: errors.schema ? 1 : 0.6, // Make it more visible when error
                      },
                    },
                  }}
                />
              </Box>
            </motion.div>
          </Grid>

          {/* Username */}
          <Grid item xs={12} sm={3}>
            <motion.div variants={itemVariants}>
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
                  name="service"
                  value={formData?.service || ""}
                  onChange={handleChange}
                  error={errors.service}
                  // helperText={errors.service ? "Service name is required" : ""}
                  disabled={isDisabled}
                  placeholder="Service Name"
                  autoComplete="off"
                  InputProps={{
                    disableUnderline: true,
                    style: {
                      backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                      color: theme.palette.text.primary,
                      borderRadius: "3px",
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
            </motion.div>
          </Grid>

          {/* Password */}
          <Grid item xs={12} sm={3}>
            <motion.div variants={itemVariants}>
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
                  name="password"
                  value={formData?.password || ""}
                  onChange={handleChange}
                  error={errors.password}
                  // helperText={errors.password ? "password is required" : ""}
                  disabled={isDisabled}
                  placeholder="Password"
                  autoComplete="off"
                  InputProps={{
                    disableUnderline: true,
                    style: {
                      backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                      color: theme.palette.text.primary,
                      borderRadius: "3px",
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
            </motion.div>
          </Grid>

          {/* Account Identifier */}
          <Grid item xs={12} sm={3}>
            <motion.div variants={itemVariants}>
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
            </motion.div>
          </Grid>

          {/* Warehouse */}
          <Grid item xs={12} sm={3}>
            <motion.div variants={itemVariants}>
              <Box sx={{ mb: 1 }}>
                <Typography
                  sx={{
                    ...headerCss,
                    color: theme.palette.text.secondary,
                    mb: 1,
                  }}
                >
                  Warehouse
                </Typography>
                <TextField
                  fullWidth
                  variant="outlined"
                  name="warehouse"
                  value={formData?.warehouse || ""}
                  onChange={handleChange}
                  disabled={isDisabled}
                  placeholder="Warehouse Name"
                  autoComplete="off"
                  InputProps={{
                    disableUnderline: true,
                    style: {
                      backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                      color: theme.palette.text.primary,
                      borderRadius: "3px",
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
            </motion.div>
          </Grid>

          {/* Role */}
          <Grid item xs={12} sm={3}>
            <motion.div variants={itemVariants}>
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
            </motion.div>
          </Grid>

          {/* Auth Method */}
          <Grid item xs={12} sm={3}>
            <motion.div variants={itemVariants}>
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
            </motion.div>
          </Grid>
        </Grid>

        {/* Buttons */}
        <Box
          component={motion.div}
          variants={itemVariants}
          sx={{
            display: "flex",
            mt: 2,
            flexDirection: { xs: "column", sm: "row" },
            gap: { xs: 2 },
          }}
        >
          <Button
            component={motion.button}
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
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
            component={motion.button}
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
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
          component={motion.button}
          variants={buttonVariants}
          whileHover="hover"
          whileTap="tap"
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


    </Box >
  );
};

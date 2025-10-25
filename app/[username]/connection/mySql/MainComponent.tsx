import ToggleDB from "../Toggler";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store/store";
import {
  Box,
  Typography,
  TextField,
  Button,
  Grid,
  useTheme,
} from "@mui/material";
import { AxiosPost } from "@/api/components/POST";
import { AxiosGet } from "@/api";
import { showAlert } from "@/store/slices/alertSlice";
import { setDbDataState } from "@/store/slices/dbDataSlice";
import StatusComponent from "../Status";
import { ValueTypes } from "../Connections";
import { useEffect, useRef, useState } from "react";
import { headerCss } from "../snowflake/MainComponent";

interface FormData {
  host: string;
  port: string;
  database: string;
  schema?: string;
  service: string;
  password: string;
  accountIdentifier?: string;
  role?: string;
  authMethod?: string;
}

interface FormField {
  label: string;
  name: keyof FormData;
  xs: number;
  type?: string;
}

interface FormErrors {
  host: boolean;
  port: boolean;
  database: boolean;
  service: boolean;
  password: boolean;
  schema?: boolean; // made optional
  accountIdentifier?: boolean;
  role?: boolean;
  authMethod?: boolean;
}

const defaultState = {
  host: "",
  port: "",
  database: "",
  schema: "",
  service: "",
  password: "",
  accountIdentifier: "",
  role: "",
  authMethod: "",
};

export const ResizableComponent = (props: ValueTypes) => {
  // const today = new Date();
  // const formattedDate = today.toLocaleDateString(); // e.g., "10/25/2023" in the US

  const { value, setValue } = props;

  const dbData = useSelector((state: RootState) => state.dbData.data);
  const user = useSelector((state: RootState) => state.loginState.user);

  const dispatch = useDispatch();

  const theme = useTheme();
  const isDarkMode = theme.palette.mode === "dark";

  const [formData, setFormData] = useState(defaultState);

  const [errors, setErrors] = useState<FormErrors>({
    host: false,
    port: false,
    database: false,
    schema: false,
    service: false,
    password: false,
  });

  const [isDisabled, setIsDisabled] = useState(false);

  useEffect(
    () => {
      const connectionString = dbData?.filter((e) => e.type === "mysql")?.[0]
        ?.connection_string;

      const regex = /mysql:\/\/([^:]+):([^@]+)@([^:]+):(\d+)\/(.+)/;
      const match = connectionString && connectionString.match(regex);

      if (match) {
        const formDataStructure = {
          service: match[1], // Extract service
          password: match[2], // Extract password
          host: match[3], // Extract host
          port: match[4], // Extract port
          database: match[5], // Extract database
          schema: "",
          accountIdentifier: "",
          role: "",
          authMethod: "",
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
      //schema: formData.schema.trim() === "",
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
      const structureString = `mysql://${formData.service}:${formData.password}@${formData.host}:${formData.port}/${formData.database}`;
      const payload = {
        type: "mysql",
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

  // const deletRec = async () => {
  //   try {
  //     await AxiosDelete({
  //       endPoint: `/${user?.org_id}/connection/mysql`,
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

  const fields: FormField[] = [
    { label: "Host Address", name: "host", xs: 6 },
    { label: "Port", name: "port", xs: 6 },
    { label: "Database Name", name: "database", xs: 6 },
    { label: "Username", name: "service", xs: 3 },
    {
      label: "Password",
      name: "password",
      xs: 3,
      type: "password",
    },
    {
      label: "Account Identifier",
      name: "accountIdentifier",
      xs: 3,
    },
    { label: "Database Schema", name: "schema", xs: 3 },
    { label: "Role", name: "role", xs: 3 },
    { label: "Auth Method", name: "authMethod", xs: 3 },
  ];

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

        <Grid container spacing={2}>
          {fields.map((field) => (
            <Grid item xs={field.xs} key={field.name}>
              <Box sx={{ mb: 1 }}>
                <Typography
                  sx={{
                    ...headerCss,
                    color: theme.palette.text.secondary,
                    mb: 1,
                  }}
                >
                  {field.label}
                </Typography>
                <TextField
                  fullWidth
                  variant="outlined"
                  type={field.type || "text"}
                  value={formData?.[field.name] || ""}
                  disabled={isDisabled}
                  onChange={handleChange}
                  name={field.name}
                  error={errors[field.name]}
                  // helperText={
                  //   errors[field.name] ? `${field.name} is required` : ""
                  // }
                  placeholder={`Your ${field.label}`}
                  autoComplete="off"
                  InputProps={{
                    disableUnderline: true,
                    style: {
                      backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                      color: theme.palette.text.primary,
                      borderRadius: "3px",
                      height: "36px",

                      border: errors[field.name] ? "1px solid #FF6A55" : "none",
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
                        color: errors[field.name] ? "#FF6A55" : undefined, // Red when error, default otherwise
                        opacity: errors[field.name] ? 1 : 0.6, // Make it more visible when error
                      },
                    },
                  }}
                />
              </Box>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ display: "flex", mt: 2, gap: 2 }}>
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

        <StatusComponent />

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

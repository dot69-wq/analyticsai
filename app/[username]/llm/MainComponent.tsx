import { useEffect, useRef, useState } from "react";
import {
  TextField,
  Button,
  Box,
  Grid,
  Typography,
  Autocomplete,
  Divider,
  useTheme,
  FormControlLabel,
  Tooltip,
  InputAdornment,
  IconButton,
  Skeleton,
} from "@mui/material";
import { IOSSwitch } from "../connection/Toggler";
import { handleDialogOpen } from "@/store/slices/dialogSlice";
import { AxiosDelete, AxiosGet, AxiosPatch, AxiosPost } from "@/api";
import { useDispatch, useSelector } from "react-redux";
import { showAlert } from "@/store/slices/alertSlice";
import { RootState } from "@/store/store";
import { AnimatePresence, motion } from "framer-motion";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import dayjs from "dayjs";
import { Visibility, VisibilityOff } from "@mui/icons-material";

const CustomCalendarIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    width="0.9em"
    height="0.9em"
    viewBox="0 0 29 29"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M19.3333 2.41669V7.25002M9.66667 2.41669V7.25002M25.375 14.5C25.375 9.94339 25.375 7.66448 23.9588 6.24952C22.5427 4.83456 20.265 4.83335 15.7083 4.83335H13.2917C8.73504 4.83335 6.45613 4.83335 5.04117 6.24952C3.62621 7.66569 3.625 9.94339 3.625 14.5V16.9167C3.625 21.4733 3.625 23.7522 5.04117 25.1672C6.45733 26.5821 8.73504 26.5834 13.2917 26.5834M3.625 12.0834H25.375"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M22.0725 22.5971L20.5416 21.75V19.656M25.3749 21.75C25.3749 23.0319 24.8657 24.2613 23.9593 25.1677C23.0528 26.0741 21.8235 26.5834 20.5416 26.5834C19.2597 26.5834 18.0303 26.0741 17.1239 25.1677C16.2175 24.2613 15.7083 23.0319 15.7083 21.75C15.7083 20.4681 16.2175 19.2388 17.1239 18.3323C18.0303 17.4259 19.2597 16.9167 20.5416 16.9167C21.8235 16.9167 23.0528 17.4259 23.9593 18.3323C24.8657 19.2388 25.3749 20.4681 25.3749 21.75Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

interface ModelInput {
  provider: string;
  api_key: string;
  label: string;
  environment: string;
  expires_at: string;
  is_active: boolean | number;
  created_by: string;

  isDisabled: boolean;
  hasError?: boolean;
  id?: number;
  is_selected?: number;
  showPass: false,
}

function getChangedOrNewRecordsById(
  currentData: ModelInput[],
  originalData: ModelInput[]
): ModelInput[] {
  const originalRecordsMap = new Map(
    originalData.map((record) => [record.id, record])
  );

  return currentData.filter((currentRecord) => {
    const originalRecord = originalRecordsMap.get(currentRecord.id);

    // If no original record with this ID exists, it's new
    if (!originalRecord) {
      return true;
    }

    // Compare each field for changes
    return (
      currentRecord.provider !== originalRecord.provider ||
      currentRecord.api_key !== originalRecord.api_key ||
      currentRecord.label !== originalRecord.label ||
      currentRecord.environment !== originalRecord.environment ||
      currentRecord.expires_at !== originalRecord.expires_at ||
      currentRecord.is_active !== originalRecord.is_active
      // ||

      // currentRecord.isDisabled !== originalRecord.isDisabled ||    
      // currentRecord.hasError !== originalRecord.hasError
    );
  });
}

export const ContentResizable = () => {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.loginState.user);
  const theme = useTheme();
  const isDarkMode = theme.palette.mode === "dark";
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [inputs, setInputs] = useState<ModelInput[]>([
    {
      provider: "",
      api_key: "",
      label: "",
      environment: "",
      expires_at: "",
      created_by: "",
      isDisabled: false,
      is_active: false,
      hasError: false,
      showPass: false,
    },
  ]);
  const [initialData, setInitialData] = useState<ModelInput[]>([]);

  const getInitialData = async () => {
    setIsLoading(true);
    try {
      const res = await AxiosGet({
        endPoint: `/${user?.org_id}/llm/keys`,
      });

      const inputRes: ModelInput[] = [];
      res?.data?.sort((a: ModelInput,b: ModelInput) => ( (a?.id ? a?.id : 2 ) -  (b?.id ? b?.id : 1) ) ).forEach((e: ModelInput) => {
        inputRes.push({
          ...e,
          isDisabled: true,
          hasError: false,
          showPass: false,
        });
      });
      setInputs(inputRes);
      setInitialData(JSON.parse(JSON.stringify(inputRes)));
      setIsLoading(false);
    } catch (e) {
      console.log(`e`, e);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getInitialData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleInputChange = (
    index: number,
    field: keyof ModelInput,
    value: string | boolean
  ) => {
    const newInputs = [...inputs];
    newInputs[index][field] = value as never;
    // if (field === "provider" || field === "api_key") {
    //   newInputs[index].hasError = false; // Reset error on change
    // }
    newInputs[index].hasError = false;
    setInputs(newInputs);
  };

  const handleCheckboxChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    const newInputs = [...inputs];
    newInputs[index].is_active = e.target.checked;
    setInputs(newInputs);
  };

  const addInputField = () => {
    setInputs([
      ...inputs,
      {
        provider: "",
        api_key: "",
        label: "",
        environment: "",
        expires_at: "",
        created_by: "",
        isDisabled: false,
        is_active: false,
        hasError: false,
        showPass: false,
      },
    ]);
  };

  const deleteRec = async (index: number) => {
    const updatedInput = JSON.parse(JSON.stringify(inputs));

    if (!updatedInput[index]?.id) {
      const updatedInputs = inputs.filter((_, i) => i !== index);
      setInputs(updatedInputs);
    } else {
      try {
        const res = await AxiosDelete({
          endPoint: `/${user?.org_id}/llm/keys/${inputs[index]?.id}`,
        });

        if (res?.status === 200) {
          dispatch(
            showAlert({ message: "Record Deleted ", severity: "warning" })
          );
          await getInitialData();
        }
      } catch (err) {
        dispatch(
          showAlert({ message: "Error in Deleting ", severity: "error" })
        );
        console.log("err", err);
      }
    }
  };

  const handleDelete = (index: number,input:ModelInput) => {
    dispatch(
      handleDialogOpen({
        message: "Are you sure you want to delete this API key?",
        func: () => deleteRec(index),
        index,
        data: {  
          provider: input?.provider,
          environment: input?.environment,
          is_active: input?.is_active,
        }
      })
    );
  };

  const handleSave = async () => {
    const changedRec = getChangedOrNewRecordsById(inputs, initialData);
    const errorRecords: ModelInput[] = [];

    // Validation
    changedRec.forEach((e) => {
      if (!e.provider || !e.api_key || !e.label || !e.environment || !e.expires_at) {
        e.hasError = true;
        errorRecords.push(e);
      }
    });

    if (errorRecords.length) {
      const recordsWithError = inputs.map((input) => {
        const errorRecord = errorRecords.find(
          (e) => e.provider === input.provider && e.api_key === input.api_key && e.label === input.label && e.environment === input.environment
        );
        return errorRecord ? { ...input, hasError: true } : input;
      });
      setInputs(recordsWithError);
      return;
    }

    if (changedRec.length) {
      try {
      // Process all updates sequentially to avoid race conditions
      for (const record of changedRec) {
        const postPut = record?.id ? AxiosPatch : AxiosPost;
        const endPoint = record?.id
          ? `/${user?.org_id}/llm/keys/${record?.id}`
          : `/${user?.org_id}/llm/keys`;

        const res = await postPut({
          endPoint: endPoint,
          payload: record,
        });

        if (![200, 201].includes(res?.status)) {
          // const handleSave = async () => {
          throw new Error(`Failed to save record: ${record.provider}`);
        }
      }

      dispatch(showAlert({ message: "Records Saved", severity: "success" }));

      // Refresh data after all updates are complete
      await getInitialData();
    } catch (err) {
      console.error("Error saving records:", err);
      dispatch(
        showAlert({
          message: "Error in Saving. Please try again.",
          severity: "error",
        })
      );

      // Refresh data even if there was an error to ensure state consistency
      await getInitialData();
    }
    }else{
        dispatch(
        showAlert({
          message: "Nothing to Save/Update",
          severity: "info",
        })
      );
    }
    
  };

  const togglePasswordVisibility = (index:number) => {
    const updatedValue = JSON.parse(JSON.stringify(inputs))
    updatedValue[index].showPass = !updatedValue[index].showPass
    setInputs(updatedValue);
  };

  const onTest = async (id:number) => {
    if(id === -1){
      dispatch(
        showAlert({
          message: "first save this record",
          severity: "info",
        })
      );
    } else {
      try {
       const endPoint = `/${user?.org_id}/llm/keys/${id}/test`

        const res = await AxiosPost({
          endPoint: endPoint,
          payload: {},
        });

        if(res?.status === 200 ) {
          dispatch(
        showAlert({
          message: "record is tested successfully",
          severity: "success",
        })
      );
        }
    }catch(err){
      console.log(err)
      dispatch(
        showAlert({
          message: "Something went wrong",
          severity: "error",
        })
      );
    }
    }
  };


  const onEdit = async (index:number) => {
    const updatedValue = JSON.parse(JSON.stringify(inputs))
    updatedValue[index].isDisabled = false;
    setInputs(updatedValue);
  };

  const contentRef = useRef<HTMLDivElement>(null);
  const [isResizing, setIsResizing] = useState<"right" | "bottom" | null>(null);

  const handleResizeBottom = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setIsResizing("bottom");
    const startY = e.clientY;
    const startHeight = contentRef.current?.offsetHeight || 0;

    const onMouseMove = (moveEvent: MouseEvent) => {
      if (!contentRef.current) return;
      const newHeight = startHeight + (moveEvent.clientY - startY);
      contentRef.current.style.height = `${Math.max(200, newHeight)}px`;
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
        padding: "3rem 2rem",
        bgcolor: isDarkMode ? "#262626" : "#F5F5F5",
        borderRadius: "16px",
        mt: { xs: 2, sm: 3, md: 4 },
        mx: { xs: 1, sm: 2 },
        boxShadow: isDarkMode
          ? "none"
          : "rgba(100, 100, 111, 0.2) 0px 7px 29px 0px",
        minHeight: inputs.length > 0 ? 200 : 20,
        // overflow: "auto",
        overflow: "visible",
        transition: isResizing ? "none" : "height 0.2s ease",
        width: { xs: "calc(100% - 16px)", sm: "calc(100% - 32px)" },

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
        <Grid container spacing={{ xs: 1, sm: 2 }} sx={{ height: "100%" }}>
          <Grid item xs={12} sx={{ flex: 1 }}>
            {/* Header Section */}

            <Box
              sx={{
                width: "100%",
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                justifyContent: "space-between",
                gap: { xs: 2, sm: 0 },
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  gap: { xs: 2, sm: 5 },
                  alignItems: { xs: "flex-start", sm: "center" },
                }}
              >
                <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
                  <svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3.25008 15.7012C2.4725 15.7012 1.80691 15.4247 1.25333 14.8717C0.699746 14.3187 0.423246 13.6532 0.423829 12.875C0.424412 12.0968 0.701496 11.4312 1.25508 10.8782C1.80866 10.3252 2.47366 10.0487 3.25008 10.0487C4.0265 10.0487 4.69208 10.3258 5.24683 10.88C5.80158 11.4342 6.07808 12.0992 6.07633 12.875C6.07458 13.6508 5.7975 14.3164 5.24508 14.8717C4.69266 15.4271 4.02766 15.7036 3.25008 15.7012ZM13.7501 15.7012C12.9725 15.7012 12.3069 15.4242 11.7533 14.87C11.1997 14.3158 10.9232 13.6508 10.9238 12.875C10.9244 12.0992 11.2015 11.4336 11.7551 10.8782C12.3087 10.3229 12.9737 10.0464 13.7501 10.0487C14.5265 10.0511 15.1921 10.3282 15.7468 10.88C16.3016 11.4318 16.5781 12.0968 16.5763 12.875C16.5746 13.6532 16.2975 14.3187 15.7451 14.8717C15.1927 15.4247 14.5277 15.7012 13.7501 15.7012ZM3.25008 14.8262C3.78733 14.8262 4.247 14.6349 4.62908 14.2522C5.01116 13.8696 5.2022 13.4105 5.2022 12.875C5.2022 12.3395 5.01087 11.8801 4.6282 11.4969C4.24554 11.1136 3.78616 10.9223 3.25008 10.9229C2.714 10.9235 2.25462 11.1148 1.87195 11.4969C1.48929 11.879 1.29795 12.3383 1.29795 12.875C1.29795 13.4117 1.48929 13.871 1.87195 14.2531C2.25462 14.6352 2.714 14.8265 3.25008 14.8271M13.7501 14.8271C14.2867 14.8271 14.7461 14.6358 15.1282 14.2531C15.5103 13.8705 15.7016 13.4111 15.7022 12.875C15.7028 12.3389 15.5115 11.8795 15.1282 11.4969C14.745 11.1142 14.2856 10.9229 13.7501 10.9229C13.2146 10.9229 12.7552 11.1142 12.372 11.4969C11.9887 11.8795 11.7974 12.3389 11.798 12.875C11.7985 13.4111 11.9899 13.8705 12.372 14.2531C12.754 14.6358 13.2137 14.8268 13.751 14.8262M8.50008 10.7006C8.13433 10.7006 7.82195 10.5711 7.56295 10.3121C7.30395 10.0531 7.17445 9.74075 7.17445 9.375C7.17445 9.00925 7.30395 8.69687 7.56295 8.43787C7.82195 8.17887 8.13433 8.04937 8.50008 8.04937C8.86583 8.04937 9.1782 8.17887 9.4372 8.43787C9.6962 8.69687 9.826 9.00925 9.82658 9.375C9.82716 9.74075 9.69737 10.0531 9.4372 10.3121C9.17704 10.5711 8.86466 10.7 8.50008 10.7006ZM8.50008 6.07712C7.7225 6.07712 7.05691 5.80004 6.50333 5.24587C5.94975 4.69171 5.67325 4.02642 5.67383 3.25C5.67441 2.47358 5.9515 1.808 6.50508 1.25325C7.05866 0.698499 7.72366 0.421999 8.50008 0.423749C9.2765 0.425499 9.94208 0.702582 10.4968 1.255C11.0516 1.80742 11.3281 2.47242 11.3263 3.25C11.3246 4.02758 11.0475 4.69317 10.4951 5.24675C9.94266 5.80033 9.27766 6.07683 8.50008 6.07625M8.50008 5.20125C9.03733 5.20125 9.497 5.00992 9.87908 4.62725C10.2612 4.24458 10.4522 3.7855 10.4522 3.25C10.4522 2.7145 10.2609 2.25512 9.8782 1.87187C9.49554 1.48862 9.03616 1.29729 8.50008 1.29787C7.964 1.29846 7.50462 1.48979 7.12195 1.87187C6.73929 2.25396 6.54795 2.71333 6.54795 3.25C6.54795 3.78667 6.73929 4.24604 7.12195 4.62812C7.50462 5.01021 7.964 5.20154 8.50008 5.20212" fill="white" />
                  </svg>

                  <Typography
                    sx={{
                      fontWeight: 700,
                      fontSize: { xs: "14px", sm: "16px" },
                      color: theme.palette.text.primary,
                    }}
                  >
                    LLM Model API Key Management
                  </Typography>
                </Box>

                <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
                  <svg width="15" height="17" viewBox="0 0 15 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4.6361 8.5L6.89022 10.7667L10.8349 6.23333M10.8349 0.566666H1.81846C1.51955 0.566666 1.23288 0.68607 1.02151 0.898611C0.810149 1.11115 0.691406 1.39942 0.691406 1.7V15.3C0.691406 15.6006 0.810149 15.8888 1.02151 16.1014C1.23288 16.3139 1.51955 16.4333 1.81846 16.4333H13.089C13.3879 16.4333 13.6746 16.3139 13.886 16.1014C14.0973 15.8888 14.2161 15.6006 14.2161 15.3V3.96667L10.8349 0.566666Z" stroke="#CF9E00" strokeWidth="1.13333" />
                  </svg>

                  <Typography
                    sx={{
                      fontWeight: 700,
                      fontSize: "12.43px",
                      color: theme.palette.text.secondary,
                      mt: 0.5
                    }}
                  >
                    Tip:
                    <span style={{ fontWeight: 400, marginLeft: "2px" }}>
                      Add and manage your API keys securely
                    </span>
                  </Typography>
                </Box>
              </Box>

              {!inputs.length && (
                <Button
                  variant="contained"
                  sx={{
                    bgcolor: "#0098D1",
                    textTransform: "capitalize",
                    mt: { xs: 1, sm: 0 },
                    width: { xs: "100%", sm: "auto" },
                    "&:hover": {
                      bgcolor: isDarkMode ? "#015a7a" : "#0280b3",
                    },
                  }}
                  onClick={addInputField}
                >
                  Add LLM model api key
                </Button>
              )}
            </Box>

            {inputs.length > 0 && <Divider sx={{ mb: 3, mt: 2 }} />}

            {/* Table Headers */}
            {inputs.length > 0 && (
              <Grid
                container
                spacing={{ xs: 1, sm: 2 }}
                sx={{
                  mb: 1,
                  display: { xs: "none", sm: "flex" },
                  alignItems: "center",
                  textAlign: "left",
                }}
              >
                {[
                  "API Key Provider",
                  "API Key",
                  "Label / Description",
                  "Environment",
                  "Expiration Date",
                  "API Key Status",
                ].map((header) => (
                  <Grid
                    item
                    sm={
                      header === "Expiration Date" || header === "Label / Description" || header === "API Key"
                        ? 2.33

                        : 1.5
                    }
                    xs={12}
                    key={header}
                  >
                    <Typography
                      sx={{
                        fontWeight: 500,
                        fontSize: "12px",
                        color: theme.palette.text.secondary,
                      }}
                    >
                      {header}
                    </Typography>
                  </Grid>
                ))}
              </Grid>
            )}

            {isLoading && <Grid
                    container
                    spacing={{ xs: 1, sm: 2 }}
                    alignItems="center"
                    mb={2}
                    sx={{ alignItems: "center" }}
                  >
                    {/* API Key Provider - Full width on mobile, 2.5 columns on sm+ */}
                    <Grid item xs={12} sm={1.5}>
                      <Skeleton variant="rounded" width="100%" height={36} />
                    </Grid>

                    {/* API Key - Full width on mobile, 2.5 columns on sm+ */}
                    <Grid item xs={12} sm={2.33}>
                       <Skeleton variant="rounded" width="100%" height={36} />
                    </Grid>

                    {/* Label/Description - Full width on mobile, 1.5 columns on sm+  */}
                    <Grid item xs={12} sm={2.33}>
                       <Skeleton variant="rounded" width="100%" height={36} />
                    </Grid>

                    {/* Environment - Full width on mobile, 1 column on sm+ */}
                    <Grid item xs={12} sm={1.5}>
                       <Skeleton variant="rounded" width="100%" height={36} />
                    </Grid>

                    {/* Expiration Date - Full width on mobile, 2.5 columns on sm+ */}
                    <Grid item xs={12} sm={2.33}>
                       <Skeleton variant="rounded" width="100%" height={36} />
                    </Grid>

                    {/* API Key Status - Full width on mobile, 1 column on sm+ */}
                    <Grid item xs={6} sm={1.5}>
                       <Skeleton variant="rounded" width="100%" height={36} />
                    </Grid>

                    {/* Delete Button - Half width on mobile, 1 column on sm+ */}
                    <Grid
                      item
                      xs={6}
                      sm={0.5}
                      sx={{
                        textAlign: { xs: "right", sm: "left" },
                        //mb: 1.25
                      }}
                    >
                       <Skeleton variant="rounded" width="100%" height={36} />
                    </Grid>
            </Grid> }

            {/* Input Fields */}
            {!isLoading && inputs.length > 0 && (
              <>
                {inputs.map((input, index) => (
                  <Grid
                    container
                    spacing={{ xs: 1, sm: 2 }}
                    key={index}
                    alignItems="center"
                    mb={2}
                    sx={{ alignItems: "center" }}
                  >
                    {/* API Key Provider - Full width on mobile, 2.5 columns on sm+ */}
                    <Grid item xs={12} sm={1.5}>
                      <Autocomplete
                        value={input.provider}
                        options={["OpenAI", "Claude", "xAI"]}
                        fullWidth
                        onChange={(_, value) =>
                          handleInputChange(index, "provider", value || "")
                        }
                        disabled={input.isDisabled}
                        disableClearable // This removes the clear (X) button
                        clearOnBlur={false} // Prevents clearing the input on blur
                        popupIcon={<svg width="8" height="6" viewBox="0 0 8 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M4.00053 5.031L0.0195312 1.05L0.550531 0.518997L4.00053 3.969L7.45053 0.518997L7.98153 1.05L4.00053 5.031Z" fill={input.hasError && !input.provider ? "#FF6A55" : "white"} />
                        </svg>
                        }
                        componentsProps={{
                          paper: {
                            sx: {
                              "& .MuiAutocomplete-option": {
                                fontSize: "12px", // Set your desired font size
                              },
                            },
                          },
                        }}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            variant="outlined"
                            size="small"
                            placeholder="Api Key Name"
                            error={input.hasError && !input.provider}
                            // helperText={
                            //   input.hasError && !input.provider && !isBelow1300
                            //     ? "api name is required"
                            //     : ""
                            // }

                            sx={{
                              borderRadius: "4px",
                              "& .MuiOutlinedInput-root": {
                                borderRadius: "4px",
                                backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                                "&:hover fieldset": {
                                  border: input.hasError && !input.provider
                                    ? "1px solid #FF6A55"
                                    : "none",
                                },
                                "& fieldset": {
                                  border: input.hasError && !input.provider
                                    ? "1px solid #FF6A55"
                                    : "none",
                                },
                                "&.Mui-focused fieldset": {
                                  border: input.hasError && !input.provider
                                    ? "1px solid #FF6A55"
                                    : "none",
                                },
                              },
                              "& .MuiInputLabel-root": {
                                fontWeight: 400,
                              },
                              "& .MuiInputBase-input::placeholder": {
                                fontSize: "12px",
                                color: input.hasError && !input.provider ? "#FF6A55" : "auto",
                                opacity: input.hasError && !input.api_key ? 1 : 0.6, // Make it more visible when error
                              },
                              "& .MuiInputBase-input": {
                                fontSize: "12px",
                                fontWeight: 400,
                              },
                              "& .MuiFormHelperText-root": {
                                fontSize: "11px",
                                marginLeft: 0,
                                marginTop: "4px",
                              },
                            }}


                          />
                        )}
                      />
                    </Grid>

                    {/* API Key - Full width on mobile, 2.5 columns on sm+ */}
                    <Grid item xs={12} sm={2.33}>
                      <TextField
                        fullWidth
                        variant="outlined"
                        disabled={input.isDisabled}
                        value={input.api_key}
                        onChange={(e) =>
                          handleInputChange(index, "api_key", e.target.value)
                        }
                        autoComplete="new-password"
                        size="small"
                        placeholder="Enter your API key"
                        error={input.hasError && !input.api_key}
                        // helperText={
                        //   input.hasError && !input.api_key && !isBelow1300
                        //     ? "API key is required"
                        //     : ""
                        // }
                        type={inputs[index].showPass ? "text" : "password"}
                        InputProps={{
                          style: {
                            border: input.hasError && !input.api_key ? "1px solid #FF6A55" : "none", // Add red border when there's an error
                          },
                          endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => togglePasswordVisibility(index)}
                          edge="end"
                          sx={{
                            padding: 0,            // remove default IconButton padding
                            width: 36,             // optional: fixed size
                            height: 36,            // optional: fixed size
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                          disabled={input.isDisabled}
                        >
                          <AnimatePresence mode="wait" initial={false}>
                            {inputs[index].showPass ? (
                              <motion.div
                                key="visible"
                                initial={{ opacity: 0, rotate: -90 }}
                                animate={{ opacity: 1, rotate: 0 }}
                                exit={{ opacity: 0, rotate: 90 }}
                                transition={{ duration: 0.2 }}
                                style={{ display: "flex", alignItems: "center", justifyContent: "center" }}
                              >
                                <VisibilityOff
                                  sx={{ color: input.hasError && !input.api_key ? '#FF6A55' : input.isDisabled ? 'rgba(255, 255, 255, 0.5)' : theme.palette.text.primary, fontSize: 20,}}
                                />
                              </motion.div>
                            ) : (
                              <motion.div
                                key="hidden"
                                initial={{ opacity: 0, rotate: 90 }}
                                animate={{ opacity: 1, rotate: 0 }}
                                exit={{ opacity: 0, rotate: -90 }}
                                transition={{ duration: 0.2 }}
                                style={{ display: "flex", alignItems: "center", justifyContent: "center" }}
                              >
                                <Visibility
                                  sx={{ color: input.hasError && !input.api_key ? '#FF6A55' : input.isDisabled ? 'rgba(255, 255, 255, 0.5)' : theme.palette.text.primary, fontSize: 20,}}
                                />
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </IconButton>
                      </InputAdornment>

                    ),
                        }}

                        sx={{
                          borderRadius: "4px",
                          // minHeight: input.hasError ? "60px" : "auto",
                          "& .MuiOutlinedInput-root": {
                            "&:hover fieldset": {
                              border: "none",
                            },
                            "& fieldset": {
                              border: "none", // This removes the border completely
                            },
                            "&.Mui-focused fieldset": {
                              border: "none",
                            },
                            borderRadius: "4px",
                            backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",

                            // "& .MuiInputBase-input::placeholder": {
                            //   fontSize: "12px",

                            // },

                            "& .MuiInputBase-input::placeholder": {
                              fontSize: "12px",
                              color: input.hasError && !input.api_key ? "#FF6A55" : undefined, // Red when error, default otherwise
                              opacity: input.hasError && !input.api_key ? 1 : 0.6, // Make it more visible when error
                            },
                          },
                          input: {
                            fontWeight: 500,
                            color: theme.palette.text.primary,
                          },
                          "& .MuiInputBase-input": {
                            fontSize: "12px",
                            fontWeight: 400,
                          },
                          "& .MuiFormHelperText-root": {
                            fontSize: "11px",
                            //color: input.hasError ? "#FF6A55" : "#666", // red for error, grey otherwise
                            marginLeft: 0,
                            marginTop: "4px",
                          },
                        }}
                      />
                    </Grid>

                    {/* Label/Description - Full width on mobile, 1.5 columns on sm+  */}
                    <Grid item xs={12} sm={2.33}>
                      <TextField
                        fullWidth
                        value={input.label}
                        disabled={input.isDisabled}
                        variant="outlined"
                        size="small"
                        placeholder="Key for content generation"
                        autoComplete="new-password"  
                        onChange={(e) =>
                          handleInputChange(index, "label", e.target.value)
                        }
                        // disabled={input.isDisabled}
                        error={input.hasError && !input.label}
                        InputProps={{
                          style: {

                            border: input.hasError && !input.label ? "1px solid #FF6A55" : "none", // Add red border when there's an error
                          },

                        }}
                        sx={{
                          borderRadius: "4px",
                          // minHeight: input.hasError ? "60px" : "auto",
                          "& .MuiOutlinedInput-root": {
                            "&:hover fieldset": {
                              border: "none",
                            },
                            "& fieldset": {
                              border: "none", // This removes the border completely
                            },
                            "&.Mui-focused fieldset": {
                              border: "none",
                            },
                            borderRadius: "4px",
                            backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",

                            "& .MuiInputBase-input::placeholder": {
                              fontSize: "12px",
                              color: input.hasError && !input.label ? "#FF6A55" : undefined, // Red when error, default otherwise
                              opacity: input.hasError && !input.label ? 1 : 0.6, // Make it more visible when error
                            },

                          },
                          input: {
                            fontWeight: 500,
                            color: theme.palette.text.primary,
                          },
                          "& .MuiInputBase-input": {
                            fontSize: "12px",
                            fontWeight: 400,
                          },
                        }}
                      />
                    </Grid>

                    {/* Environment - Full width on mobile, 1 column on sm+ */}
                    <Grid item xs={12} sm={1.5}>
                      <Autocomplete
                        options={["Dev", "QA", "Prod"]}
                        fullWidth
                        disabled={input.isDisabled}
                        value={input.environment}
                        onChange={(_, value) =>
                          handleInputChange(index, "environment", value || "")
                        }
                        disableClearable // This removes the clear (X) button
                        clearOnBlur={false} // Prevents clearing the input on blur
                        popupIcon={<svg width="8" height="6" viewBox="0 0 8 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M4.00053 5.031L0.0195312 1.05L0.550531 0.518997L4.00053 3.969L7.45053 0.518997L7.98153 1.05L4.00053 5.031Z" fill={input.hasError && !input.provider ? "#FF6A55" : "white"} />
                        </svg>
                        }
                        componentsProps={{
                          paper: {
                            sx: {
                              "& .MuiAutocomplete-option": {
                                fontSize: "12px", // Set your desired font size
                              },
                            },
                          },
                        }}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            variant="outlined"
                            size="small"
                            placeholder="Environment"
                            error={input.hasError && !input.environment}
                            // helperText={
                            //   input.hasError && !input.environment && !isBelow1300
                            //     ? "api name is required"
                            //     : ""
                            // }
                            sx={{
                              borderRadius: "4px",
                              "& .MuiOutlinedInput-root": {
                                borderRadius: "4px",
                                backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                                "&:hover fieldset": {
                                  border: input.hasError && !input.environment
                                    ? "1px solid #FF6A55"
                                    : "none",
                                },
                                "& fieldset": {
                                  border: input.hasError && !input.environment
                                    ? "1px solid #FF6A55"
                                    : "none",
                                },
                                "&.Mui-focused fieldset": {
                                  border: input.hasError && !input.environment
                                    ? "1px solid #FF6A55"
                                    : "none",
                                },
                              },
                              "& .MuiInputLabel-root": {
                                fontWeight: 400,
                              },
                              "& .MuiInputBase-input::placeholder": {
                                fontSize: "12px",
                                color: input.hasError && !input.environment ? "#FF6A55" : "auto",
                                opacity: input.hasError && !input.api_key ? 1 : 0.6, // Make it more visible when error
                              },
                              "& .MuiInputBase-input": {
                                fontSize: "12px",
                                fontWeight: 400,
                              },
                              "& .MuiFormHelperText-root": {
                                fontSize: "11px",
                                marginLeft: 0,
                                marginTop: "4px",
                              },
                            }}


                          />
                        )}
                      />

                    </Grid>

                    {/* Expiration Date - Full width on mobile, 2.5 columns on sm+ */}
                    <Grid item xs={12} sm={2.33}>
                      <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DatePicker
                          format="DD/MM/YYYY"
                          openTo="year"
                          views={["year", "month", "day"]}
                          value={input.expires_at ? dayjs(input.expires_at) : null}
                          disabled={input.isDisabled} 
                          onChange={(newValue) =>
                            handleInputChange(
                              index,
                              "expires_at",
                              newValue ? newValue.toISOString() : ""
                            )
                          }
                          slots={{
                            openPickerIcon: CustomCalendarIcon,
                          }}
                          minDate={dayjs()}
                          slotProps={{
                            textField: {
                              variant: "standard",
                              placeholder: "Select date",
                              error: input.hasError && !input.expires_at,
                              InputProps: {
                                disableUnderline: true,
                                sx: {
                                  fontWeight: 400,
                                  fontSize: "12px",
                                  height: "36px",
                                  borderRadius: "4px",
                                  backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                                  overflow: "hidden",
                                  m: 0,
                                  color: theme.palette.text.primary,
                                  width: "100%",
                                  maxWidth: "100%",
                                  pl: 2,
                                  border: (input.hasError && !input.expires_at) ? "1px solid #f44336" : "1px solid transparent",
                               
 "& .MuiPickersInputBase-sectionsContainer": {
          color: input.hasError && !input.expires_at
            ? '#FF6A55'
            : input.isDisabled ? 'rgba(255, 255, 255, 0.5)' : theme.palette.text.primary, // placeholder/faded color
          opacity:1
        },
                                   // 🔹 custom disabled styles
          "&.Mui-disabled": {
            color: "rgba(255, 255, 255, 0.5)", // input text
            WebkitTextFillColor: "rgba(255, 255, 255, 0.5)", // fixes Safari
          },

          "& .MuiInputAdornment-root svg": {
            color: input.hasError && !input.expires_at ? '#FF6A55' : input.isDisabled ? 'rgba(255, 255, 255, 0.5)' : theme.palette.text.primary,
          },

                                },
                              },
                              inputProps: {
        placeholder: "Select date", // 👈 replaces MM/DD/YYYY
      },
                              sx: {
                                p: 0,
                                width: "100%",
                              },
                            },
                            popper: {
                              sx: {
                                "& .MuiPaper-root": {
                                  maxWidth: "calc(100vw - 32px)",
                                  transform: "translateX(-10px) !important",
                                },
                              },
                            },
                          }}
                        />
                      </LocalizationProvider>

                    </Grid>

                    {/* API Key Status - Full width on mobile, 1 column on sm+ */}
                    <Grid item xs={6} sm={1.5}>
                      <FormControlLabel
                        control={
                          <IOSSwitch
                            checked={input.is_active || input.is_active === 1 ? true : false}
                            onChange={(e) => handleCheckboxChange(e, index)}
                            sx={{ ml: 1 }}
                            disabled={input.isDisabled}
                          />
                        }
                        label={
                          <Typography
                            sx={{
                              color: input.is_active || input.is_active === 1
                                ? theme.palette.text.primary
                                : theme.palette.text.secondary,
                              ml: 1,
                              fontSize: "12px",
                              fontWeight: 500,
                            }}
                          >
                            {input.is_active || input.is_active === 1 ? "Active" : "InActive"}
                          </Typography>
                        }
                        sx={{
                          marginRight: 0,
                          // minHeight: input.hasError ? "60px" : "auto",
                          display: "flex",
                          alignItems: "flex-start",
                          //pt: input.hasError ? 1 : 0,
                        }}
                      />
                    </Grid>

                    {/* Delete Button - Half width on mobile, 1 column on sm+ */}
                    <Grid
                      item
                      xs={6}
                      sm={0.5}
                      sx={{
                        textAlign: { xs: "right", sm: "left" },
                        mb: 1.25
                      }}
                    >
                      <Tooltip
                        title={
                          <Box>
                            <Box
                              onClick={() => onTest(input.id ? input.id : -1)}
                              sx={{
                                cursor: "pointer",
                                fontWeight: 400,
                                fontSize: "11px",
                                lineHeight: "222%",
                                padding: "2px 12px",

                              }}
                            >
                              Test Key
                            </Box>
                            <Box
                              onClick={() => onEdit(index)}
                              sx={{
                                cursor: "pointer",
                                fontWeight: 400,
                                fontSize: "11px",
                                lineHeight: "222%",
                                padding: "2px 12px",

                              }}
                            >
                              Edit Key Info
                            </Box>
                            <Box
                              onClick={() => handleDelete(index,input)}
                              sx={{
                                cursor: "pointer",
                                fontWeight: 400,
                                fontSize: "11px",
                                lineHeight: "222%",
                                padding: "2px 12px",

                              }}
                            >
                              Delete Key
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
                        <svg width="19" height="5" viewBox="0 0 19 5" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M2.20833 0.416672C1.0625 0.416672 0.125 1.35417 0.125 2.50001C0.125 3.64584 1.0625 4.58334 2.20833 4.58334C3.35417 4.58334 4.29167 3.64584 4.29167 2.50001C4.29167 1.35417 3.35417 0.416672 2.20833 0.416672ZM16.7917 0.416672C15.6458 0.416672 14.7083 1.35417 14.7083 2.50001C14.7083 3.64584 15.6458 4.58334 16.7917 4.58334C17.9375 4.58334 18.875 3.64584 18.875 2.50001C18.875 1.35417 17.9375 0.416672 16.7917 0.416672ZM9.5 0.416672C8.35417 0.416672 7.41667 1.35417 7.41667 2.50001C7.41667 3.64584 8.35417 4.58334 9.5 4.58334C10.6458 4.58334 11.5833 3.64584 11.5833 2.50001C11.5833 1.35417 10.6458 0.416672 9.5 0.416672Z" fill="#A3A3A3" />
                        </svg>
                      </Tooltip>
                    </Grid>
                  </Grid>
                ))}

                {/* Action Buttons - Stack vertically on mobile, row on sm+ */}
                <Box
                  component={motion.div}
                  sx={{
                    display: "flex",
                    mt: 2.5,
                    flexDirection: { xs: "column", sm: "row" },
                    gap: 2,
                  }}
                >
                  <Button
                    component={motion.button}
                    whileHover="hover"
                    whileTap="tap"
                    variant="contained"
                    sx={{
                      textTransform: "capitalize",
                      bgcolor: "#0098D1",
                      "&:hover": {
                        bgcolor: isDarkMode ? "#015a7a" : "#0280b3",
                      },
                      minWidth: "83px",
                      height: "31px",
                      width: { xs: "100%", sm: "auto" },

                      fontWeight: 500,
                      fontSize: "12px"


                    }}
                    onClick={addInputField}
                  >
                    Add Key
                  </Button>
                  <Button
                    component={motion.button}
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
                      width: { xs: "100%", sm: "83px" },
                      height: "31px",
                      border: "1px solid #0098D1", fontWeight: 500,
                      fontSize: "12px"
                    }}
                    onClick={handleSave}
                  >
                    Save
                  </Button>
                </Box>
              </>
            )}
          </Grid>
        </Grid >
      </Box>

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

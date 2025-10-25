import { Autocomplete, Box, Button, Grid, TextField, Typography, useTheme } from '@mui/material'
import React, { useState } from 'react'
import ToggleWorkflow from './components/Toggle'
import { headerCss } from '../connection/snowflake/MainComponent';
import EditScriptModal from './components/EditModal';
import ExecutionLogModal from './components/LogModal';
import SettingsPanel from './components/Settings';
import SuccessfulModal from './components/SuccessfulModal';
import WorkflowMovement from './cardConnection/Connection';
import AddEditTaskModal from './components/Modal';
import { ReactFlowProvider } from 'reactflow';

export interface dataBlock {
  id: string;
  position?: { x: number; y: number };
}

const NewWorkflow = () => {

  const theme = useTheme();
  const isDarkMode = theme.palette.mode === "dark";

  const [value, setValue] = useState(0);
  const [open, setOpen] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [openLog, setOpenLog] = useState(false);
  const [isTestWorkflow, setIsTestWorkflow] = useState(false);

  const [workflowData, setWorkflowData] = useState<dataBlock[] | []>([]);
  const [modalMode, setModalMode] = useState("add");

  const toggleProp = {
    value, setValue
  }

  const modalProp = {
    setWorkflowData,
    open,
    onClose: () => setOpen(false),
    modalMode,
    setOpenEdit
  }

  const modalEditProp = {
    open: openEdit,
    onClose: () => setOpenEdit(false)
  }

  const modalLogProp = {
    onClose: () => setOpenLog(false)
  }

  const modalSuccessProp = {
    open: isTestWorkflow,
    onClose: () => setIsTestWorkflow(false)

  }

  return (
    <Box sx={{ borderRadius: "8px", height: "100%", flex: 1, display: 'flex', flexDirection: "column", overflow: "hidden" }}>
      <ToggleWorkflow  {...toggleProp} />

      <Box sx={{ height: "1.5rem" }} />

      {value === 0 ?
        <Box sx={{ overflowY: "auto" }}>
          <Grid container spacing={2}>
            <Grid item xs={2}>
              <Box sx={{ mb: 1 }}>
                <Typography
                  sx={{
                    ...headerCss,
                    color: theme.palette.text.secondary,
                    mb: 1,
                  }}
                >
                  Workflow Name
                </Typography>

                <TextField
                  fullWidth
                  variant="outlined"
                  // value={formData?.host || ""}
                  // disabled={isDisabled}
                  // onChange={handleChange}
                  name="workflowName"
                  // error={errors.host}
                  // helperText={errors.host ? "host is required" : ""}
                  placeholder="Workflow Name"
                  autoComplete="off"
                  InputProps={{
                    disableUnderline: true,
                    style: {
                      backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                      color: theme.palette.text.primary,
                      borderRadius: "3px",
                      height: "36px",
                      // border: errors.host ? "1px solid #FF6A55" : "none",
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
                        // color: errors.host ? "#FF6A55" : undefined, // Red when error, default otherwise
                        // opacity: errors.host ? 1 : 0.6, // Make it more visible when error
                      },
                    },
                  }}
                />
              </Box>
            </Grid>

            <Grid item xs={4}>
              <Box sx={{ mb: 1 }}>
                <Typography
                  sx={{
                    ...headerCss,
                    color: theme.palette.text.secondary,
                    mb: 1,
                  }}
                >
                  Description
                </Typography>

                <TextField
                  fullWidth
                  variant="outlined"
                  // value={formData?.port || ""}
                  // disabled={isDisabled}
                  // onChange={handleChange}
                  name="Description"
                  //error={errors.port}
                  // helperText={errors.port ? "port is required" : ""}
                  placeholder="Description"
                  autoComplete="off"
                  InputProps={{
                    disableUnderline: true,
                    style: {
                      backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                      color: theme.palette.text.primary,
                      borderRadius: "3px",
                      height: "36px",
                      // border: errors.port ? "1px solid #FF6A55" : "none",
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
                        // color: errors.port ? "#FF6A55" : undefined, // Red when error, default otherwise
                        // opacity: errors.port ? 1 : 0.6, // Make it more visible when error
                      },
                    },
                  }}
                />
              </Box>
            </Grid>

            <Grid item sm={2}>
              <Box sx={{ mb: 1 }}>
                <Typography
                  sx={{
                    ...headerCss,
                    color: theme.palette.text.secondary,
                    mb: 1,
                  }}
                >
                  Environment
                </Typography>
                <Autocomplete
                  // value={input.apiName}
                  options={["OpenAI", "Claude", "xAI"]}
                  fullWidth
                  // onChange={(_, value) =>
                  //   handleInputChange(index, "apiName", value || "")
                  // }
                  disableClearable // This removes the clear (X) button
                  clearOnBlur={false} // Prevents clearing the input on blur
                  popupIcon={<svg width="8" height="6" viewBox="0 0 8 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4.00053 5.031L0.0195312 1.05L0.550531 0.518997L4.00053 3.969L7.45053 0.518997L7.98153 1.05L4.00053 5.031Z" fill={"white"} />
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
                      // error={input.hasError && !input.apiName}
                      // helperText={
                      //   input.hasError && !input.apiName && !isBelow1300
                      //     ? "api name is required"
                      //     : ""
                      // }

                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: "4px",
                          backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                          paddingTop: "2px",
                          paddingBottom: "2px",
                          height: "36px", // Decrease input box height
                          "&:hover fieldset": { border: "none" },
                          "& fieldset": { border: "none" },
                          "&.Mui-focused fieldset": { border: "none" },
                        },
                        "& .MuiInputBase-input": {
                          fontSize: "12px",
                          fontWeight: 400,
                          padding: "0px", // Controls internal input height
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
              </Box>
            </Grid>

            <Grid item sm={4}>
              <Box sx={{ mb: 1 }}>
                <Typography
                  sx={{
                    ...headerCss,
                    color: theme.palette.text.secondary,
                    mb: 1,
                  }}
                >
                  Tags
                </Typography>
                <Autocomplete
                  multiple
                  options={["OpenAI", "Claude", "xAI"]}
                  fullWidth
                  disableClearable
                  clearOnBlur={false}
                  popupIcon={
                    <svg width="8" height="6" viewBox="0 0 8 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M4.00053 5.031L0.0195312 1.05L0.550531 0.518997L4.00053 3.969L7.45053 0.518997L7.98153 1.05L4.00053 5.031Z"
                        fill={"white"}
                      />
                    </svg>
                  }
                  componentsProps={{
                    paper: {
                      sx: {
                        "& .MuiAutocomplete-option": {
                          fontSize: "12px",
                        },
                      },
                    },
                  }}

                  renderTags={(value: readonly string[], getTagProps) =>
                    value.map((option: string, index: number) => {
                      const { onDelete, ...tagProps } = getTagProps({ index });
                      return (
                        <Box
                          {...tagProps}
                          sx={{
                            backgroundColor: isDarkMode ? "#353535" : "#cfcfcf",
                            color: isDarkMode ? "#fff" : "#000",
                            borderRadius: "3px",
                            padding: "0px 6px 0px 8px",
                            fontSize: "11px",
                            fontWeight: 500,
                            margin: "1px",
                            display: "flex",
                            alignItems: "center",
                            height: "20px",
                          }}
                          key={index}
                        >
                          {option}
                          <svg onClick={onDelete} style={{ marginLeft: "2px" }} width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M4.08203 4.08334L9.91536 9.91668M4.08203 9.91668L9.91536 4.08334" stroke="#A3A3A3" strokeWidth="1.16667" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>


                        </Box>
                      );
                    })
                  }
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      variant="outlined"
                      size="small"
                      placeholder="Tags"
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: "4px",
                          backgroundColor: isDarkMode ? "#404040" : "#e0e0e0",
                          paddingTop: "2px",
                          paddingBottom: "2px",
                          minHeight: "36px", // Decrease input box height
                          "&:hover fieldset": { border: "none" },
                          "& fieldset": { border: "none" },
                          "&.Mui-focused fieldset": { border: "none" },
                        },
                        "& .MuiInputBase-input": {
                          fontSize: "12px",
                          fontWeight: 400,
                          padding: "4px 0px", // Controls internal input height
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

              </Box>
            </Grid>
          </Grid>

          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", mt: "1rem", mb: 1.5 }}>

            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8.88858 12.5355L7.43952 11.0856C7.39999 11.0461 7.3564 11.0163 7.30875 10.9963C7.26109 10.9763 7.21236 10.9665 7.16254 10.9671C7.11272 10.9676 7.06074 10.9773 7.00659 10.9963C6.95244 11.0152 6.90533 11.045 6.86526 11.0856C6.77591 11.175 6.73124 11.2716 6.73124 11.3756C6.73124 11.4796 6.77591 11.576 6.86526 11.6648L8.43534 13.2397C8.50574 13.3101 8.57803 13.3599 8.65221 13.3892C8.7264 13.4173 8.80708 13.4314 8.89427 13.4314C8.98145 13.4314 9.06213 13.4173 9.13632 13.3892C9.2105 13.361 9.28306 13.3112 9.354 13.2397L12.629 9.96392C12.7081 9.88486 12.7503 9.7901 12.7557 9.67963C12.7611 9.56916 12.7189 9.46926 12.629 9.37991C12.5391 9.29056 12.4416 9.24589 12.3366 9.24589C12.2315 9.24589 12.1341 9.29056 12.0442 9.37991L8.88858 12.5355ZM5.37315 17.0573C4.99897 17.0573 4.68679 16.9322 4.43662 16.6821C4.18645 16.4319 4.06109 16.1197 4.06055 15.7455V3.74856C4.06055 3.37492 4.1859 3.06301 4.43662 2.81284C4.68734 2.56267 4.99951 2.43731 5.37315 2.43677H11.2319C11.4068 2.43677 11.5769 2.47197 11.742 2.54236C11.9072 2.61276 12.0485 2.70725 12.166 2.82584L15.0422 5.70203C15.1597 5.82007 15.2539 5.9614 15.3249 6.12602C15.3958 6.29064 15.4313 6.46067 15.4313 6.63612V15.7447C15.4313 16.1184 15.3059 16.4305 15.0552 16.6813C14.8045 16.932 14.4929 17.0573 14.1203 17.0573H5.37315ZM11.3708 5.84173V3.24902H5.37315C5.24806 3.24902 5.13326 3.301 5.02875 3.40497C4.92424 3.50894 4.87226 3.62347 4.8728 3.74856V15.7455C4.8728 15.8701 4.92478 15.9846 5.02875 16.0891C5.13272 16.1936 5.24725 16.2456 5.37234 16.2451H14.1203C14.2448 16.2451 14.3594 16.1931 14.4639 16.0891C14.5684 15.9852 14.6204 15.8704 14.6198 15.7447V6.49803H12.0271C11.8381 6.49803 11.6816 6.43576 11.5576 6.31122C11.4336 6.18667 11.3714 6.03018 11.3708 5.84173Z" fill="white" />
                </svg>
                <Typography sx={{ fontWeight: 700, fontSize: "13px" }}>
                  Tasks
                </Typography>
              </Box>
              <Button
                onClick={() => { setOpen(true); setModalMode("add") }}
                variant="outlined"
                startIcon={<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12.6673 8.66533H8.66732V12.6653H7.33398V8.66533H3.33398V7.332H7.33398V3.332H8.66732V7.332H12.6673V8.66533Z" fill="white" />
                </svg>
                }
                sx={{
                  textTransform: "capitalize",
                  color: theme.palette.text.primary,
                  borderColor: isDarkMode ? "#0098D1" : "#e0e0e0",
                  backgroundColor: isDarkMode ? "#262626" : "#e0e0e0",
                  "&:hover": {
                    borderColor: isDarkMode ? "#505050" : "#d0d0d0",
                    backgroundColor: isDarkMode ? "#505050" : "#d0d0d0",
                  },
                  height: "24px",
                  border: "1px solid #0098D1",

                  fontWeight: 400,
                  fontSize: "11px",

                }}
              >
                <span style={{ paddingTop: "2px", display: "inline-block" }}>Add Task</span>
              </Button>
            </Box>

            <Box sx={{ display: "flex", alignItems: "center", gap: 2, }}>
              <Button
                onClick={() => setIsTestWorkflow(true)}
                variant="outlined"
                startIcon={<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5.33398 4L12.0007 8L5.33398 12V4Z" fill="white" stroke="white" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
                </svg>

                }
                sx={{
                  textTransform: "capitalize",
                  color: theme.palette.text.primary,
                  borderColor: isDarkMode ? "#0098D1" : "#e0e0e0",
                  backgroundColor: isDarkMode ? "#262626" : "#e0e0e0",
                  "&:hover": {
                    borderColor: isDarkMode ? "#505050" : "#d0d0d0",
                    backgroundColor: isDarkMode ? "#505050" : "#d0d0d0",
                  },
                  height: "24px",
                  border: "1px solid #0098D1",

                  fontWeight: 400,
                  fontSize: "11px"
                }}
              >
                <span style={{ paddingTop: "2px", display: "inline-block" }}>Test Workflow</span>

              </Button>
              <Button
                onClick={() => setOpenLog(true)}
                variant="outlined"
                startIcon={<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2.66602 8H2.67268M2.66602 4H2.67268M2.66602 12H2.67268M5.33268 12H6.66602M5.33268 8H6.66602M5.33268 4H6.66602M9.33268 4H13.3327M9.33268 8H13.3327M9.33268 12H13.3327" stroke="white" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
                </svg>

                }
                sx={{
                  textTransform: "capitalize",
                  color: theme.palette.text.primary,
                  borderColor: isDarkMode ? "#0098D1" : "#e0e0e0",
                  backgroundColor: isDarkMode ? "#262626" : "#e0e0e0",
                  "&:hover": {
                    borderColor: isDarkMode ? "#505050" : "#d0d0d0",
                    backgroundColor: isDarkMode ? "#505050" : "#d0d0d0",
                  },
                  height: "24px",
                  border: "1px solid #0098D1",

                  fontWeight: 400,
                  fontSize: "11px"
                }}
              >
                <span style={{ paddingTop: "2px", display: "inline-block" }}>Logs</span>

              </Button>
            </Box>

          </Box>



          <Box
            sx={{
              borderRadius: "8px",
              background: "#FFFFFF17",
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "3rem",
              flexWrap: "wrap", // enables horizontal + vertical layout
            }}
          >
            <ReactFlowProvider>
              <WorkflowMovement setOpen={setOpen} workflowData={workflowData} mode="edit" setModalMode={setModalMode} setWorkflowData={setWorkflowData} />
            </ReactFlowProvider>
          </Box>



          {/* {switchMode === "drag" &&
            // <DndProvider backend={HTML5Backend}>
            //   <Box
            //     sx={{
            //       borderRadius: "8px",
            //       background: "#FFFFFF17",
            //       // flex: 1,
            //       display: "flex",
            //       alignItems: "flex-start",
            //       justifyContent: "flex-start",
            //       gap: "4.25rem",
            //       flexWrap: "wrap", // enables horizontal + vertical layout,
            //       height: "calc(100vh - 25rem)",
            //       p: 3
            //     }}
            //   >
            //     {workflowData.map((card, index) => (
            //       <TaskCard
            //         key={card.id}
            //         index={index}
            //         id={card.id}
            //         moveCard={moveCard}
            //         setOpen={setOpen}
            //         setModalMode={setModalMode}
            //       />
            //     ))}
            //   </Box>
            // </DndProvider>
            // <ConnectionDiagram />
            // <CardFlow />
          } */}

          {openLog && <ExecutionLogModal {...modalLogProp} />}

          <Box sx={{ display: "flex", alignItems: "center", gap: 2, mt: 2 }}>
            <Button variant='contained' sx={{
              height: "31px",
              borderRadius: "3px", background: "#0098D1",
              fontWeight: 500, fontSize: "12px", color: "#F5F5F5",
              textTransform: "capitalize"

            }}>
              Create Workflow
            </Button>
            <Button variant='contained' sx={{
              height: "31px", borderRadius: "3px", background: "#353535", fontWeight: 500, fontSize: "12px", color: "#F5F5F5",
              textTransform: "capitalize"
            }}>
              Cancel
            </Button>
          </Box>
        </Box> :
        value === 1 ?
          <Box sx={{ height: "calc(100vh - 14rem)", overflowY: "auto" }}>
            <SettingsPanel />
          </Box>
          : null
      }

      <AddEditTaskModal {...modalProp} />
      <EditScriptModal {...modalEditProp} />
      <SuccessfulModal {...modalSuccessProp} />

    </Box >
  )
}

export default NewWorkflow
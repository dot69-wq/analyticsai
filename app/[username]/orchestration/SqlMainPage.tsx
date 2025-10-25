import React, { useState, useEffect } from "react";
import {
  Typography,
  Paper,
  Box,
  Button,
  Divider,
  Stack,
  useTheme,
} from "@mui/material";
import SqlEditor from "./SqlEditor";
import { AnimatePresence, motion } from "framer-motion";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import EditIcon from "@mui/icons-material/Edit";
import QueryStatsIcon from "@mui/icons-material/QueryStats";
import { Edge } from "reactflow";
import WorkFlowMain from "./WorkFlowMain";
import { AxiosGet } from "@/api";
import { RootState } from "@/store/store";
import { useSelector } from "react-redux";

export type SqlQuery = {
  name: string;
  description: string;
  updated_at: string;
  type: string;
  id?: number | undefined;
};

export interface queryDataType {
  name: string;
}

export interface workFlowEdit {
  name: string;
  // sqlData: SqlBlock[];
  edges: Edge[];
  description: string;
  id?: number | undefined;
}

export interface formType {
  recordName: string;
  description: string;
}

export const defaultFormData = {
  recordName: "",
  description: "",
};

const Main: React.FC = () => {
  const theme = useTheme();
  const isDarkMode = theme.palette.mode === "dark";
  const user = useSelector((state: RootState) => state.loginState.user);

  const [openSidebar, setOpenSidebar] = useState(true);
  // const [queryData, setQueryData] = useState<queryDataType[]>([]);
  const [open, setOpen] = React.useState(false);
  const [isWorkFlow, setIsWorkFlow] = useState(false);
  const [workFlowEditData, setWorkFlowEditData] = useState<workFlowEdit | null>(
    null
  );

  console.log(workFlowEditData)

  // Load saved state from sessionStorage
  const loadState = (
    key: string,
    defaultValue: boolean | string | object[] | object // Add object type
  ) => {
    if (typeof window !== "undefined") {
      const storedValue = sessionStorage.getItem(key);
      return storedValue ? JSON.parse(storedValue) : defaultValue;
    }
    return defaultValue;
  };

  const [formNameData, setFormNameData] = useState(() =>
    loadState("formData", defaultFormData)
  );

  const [workFlowData, setWorkFlowData] = useState(() =>
    loadState("workFlowData", [])
  );
  const [sqlMasterData, setSqlMasterData] = useState(() =>
    loadState("sqlMasterData", [])
  );
  const [isNewSql, setIsNewSql] = useState(() => loadState("isNewSql", false));
  const [isSqlEditor, setIsSqlEditor] = useState(() =>
    loadState("isSqlEditor", true)
  );

  // Save state to sessionStorage whenever it changes
  useEffect(() => {
    const getSql = async () => {
      const res = await AxiosGet({
        endPoint: `/${user?.org_id}/${user?.email}/list-sqls`,
      });
      setSqlMasterData?.(res?.data?.files);
    };
    if (!isWorkFlow && !isNewSql && !isSqlEditor) {
      getSql();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isWorkFlow, isNewSql, isSqlEditor]);

  useEffect(() => {
    sessionStorage.setItem("workFlowData", JSON.stringify(workFlowData));
  }, [workFlowData]);

  useEffect(() => {
    sessionStorage.setItem("sqlMasterData", JSON.stringify(sqlMasterData));
  }, [sqlMasterData]);

  useEffect(() => {
    sessionStorage.setItem("isNewSql", JSON.stringify(isNewSql));
  }, [isNewSql]);

  useEffect(() => {
    sessionStorage.setItem("isSqlEditor", JSON.stringify(isSqlEditor));
  }, [isSqlEditor]);

  useEffect(() => {
    sessionStorage.setItem("formData", JSON.stringify(formNameData));
  }, [formNameData]);

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });

  const onWorkflowEdit = async (id: number) => {
    const res = await AxiosGet({
      endPoint: `/workflow/${user?.org_id}/${user?.email}/${id}`,
    });
    setWorkFlowEditData(res?.data);
  };

  const sqlEditorProps = {
    setIsNewSql,
    setIsSqlEditor,
    openSidebar,
    setOpenSidebar,
    sqlMasterData,
    setSqlMasterData,
    open,
    setOpen,
    workFlowData,
    setWorkFlowData,
    setIsWorkFlow,
    formNameData,
    setFormNameData,
  };

  // const workFlowProps = {
  //   ...sqlEditorProps,
  //   workFlowEditData,
  // };

  const workFlowMainProps = {
    workFlowData,
    setIsSqlEditor,
    setIsNewSql,
    setIsWorkFlow,
    setWorkFlowData,
    onWorkflowEdit,
    setWorkFlowEditData,
    setFormNameData,
  };

  return (
    <Box
      sx={{
        maxWidth: "100%",
        display: "flex",
        justifyContent: "center",
        bgcolor: theme.palette.background.default,
        minHeight: "100vh",
      }}
    >
      <AnimatePresence mode="wait">
        {!isWorkFlow && !isNewSql && !isSqlEditor && (
          <motion.div
            key="saved-sql"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            style={{ width: "100%", maxWidth: "900px" }}
          >
            <Box
              display="flex"
              flexDirection="column"
              gap={3}
              sx={{ py: 6, px: 2 }}
            >
              {/* Header */}
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
              >
                <Typography
                  variant="h4"
                  fontWeight={600}
                  color={theme.palette.text.primary}
                >
                  <QueryStatsIcon
                    sx={{
                      mr: 1,
                      verticalAlign: "middle",
                      color: theme.palette.text.primary,
                    }}
                  />
                  Saved SQL Queries
                </Typography>
                <Box>
                  <Button
                    variant="contained"
                    onClick={() => setIsWorkFlow(true)}
                    sx={{
                      textTransform: "none",
                      borderRadius: 2,
                      px: 3,
                      py: 1,
                      mr: 1,
                      bgcolor: isDarkMode ? "#424242" : "#1976d2",
                      "&:hover": {
                        bgcolor: isDarkMode ? "#535353" : "#1565c0",
                      },
                    }}
                  >
                    Workflow
                  </Button>
                  <Button
                    variant="contained"
                    onClick={() => setIsSqlEditor(true)}
                    startIcon={<AddCircleIcon />}
                    sx={{
                      textTransform: "none",
                      borderRadius: 2,
                      px: 3,
                      py: 1,
                      bgcolor: isDarkMode ? "#424242" : "#1976d2",
                      "&:hover": {
                        bgcolor: isDarkMode ? "#535353" : "#1565c0",
                      },
                    }}
                  >
                    New Sql
                  </Button>
                </Box>
              </Stack>

              <Divider
                sx={{ borderColor: isDarkMode ? "#424242" : "#e0e0e0" }}
              />

              {/* List of saved SQLs */}
              {sqlMasterData?.length > 0 ? (
                sqlMasterData?.map((query: SqlQuery, index: number) => (
                  <Paper
                    key={index}
                    elevation={isDarkMode ? 0 : 3}
                    sx={{
                      p: 3,
                      borderRadius: 3,
                      display: "flex",
                      flexDirection: "column",
                      gap: 1.5,
                      bgcolor: isDarkMode ? "#1e1e1e" : "#ffffff",
                      border: isDarkMode ? "1px solid #424242" : "none",
                    }}
                  >
                    <Typography
                      variant="h6"
                      fontWeight={600}
                      color={theme.palette.text.primary}
                    >
                      {query.name}
                    </Typography>
                    <Typography
                      variant="body2"
                      color={theme.palette.text.secondary}
                    >
                      {query.description}
                    </Typography>

                    <Stack
                      direction="row"
                      spacing={1}
                      alignItems="center"
                      mt={1}
                    >
                      <Typography
                        variant="caption"
                        color={theme.palette.text.secondary}
                      >
                        Created on {formatDate(query.updated_at)}
                      </Typography>
                    </Stack>

                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "flex-end",
                        mt: 2,
                      }}
                    >
                      <Button
                        variant="outlined"
                        size="small"
                        onClick={() => setIsSqlEditor(true)}
                        startIcon={<EditIcon />}
                        sx={{
                          textTransform: "none",
                          borderRadius: 2,
                          px: 2.5,
                          color: theme.palette.text.primary,
                          borderColor: isDarkMode ? "#424242" : "#e0e0e0",
                          "&:hover": {
                            borderColor: isDarkMode ? "#535353" : "#d0d0d0",
                            bgcolor: isDarkMode ? "#2a2a2a" : "#f5f5f5",
                          },
                        }}
                      >
                        Edit
                      </Button>
                    </Box>
                  </Paper>
                ))
              ) : (
                <Box sx={{ pt: "1rem", display: "grid", placeItems: "center" }}>
                  <Typography
                    sx={{
                      mb: 3,
                      fontSize: "24px",
                      color: theme.palette.text.primary,
                    }}
                  >
                    Create your new Sql
                  </Typography>
                  <Button
                    variant="contained"
                    onClick={() => setIsSqlEditor(true)}
                    startIcon={<AddCircleIcon />}
                    sx={{
                      textTransform: "none",
                      borderRadius: 2,
                      px: 3,
                      py: 1,
                      bgcolor: isDarkMode ? "#424242" : "#1976d2",
                      "&:hover": {
                        bgcolor: isDarkMode ? "#535353" : "#1565c0",
                      },
                    }}
                  >
                    New Sql
                  </Button>
                </Box>
              )}
            </Box>
          </motion.div>
        )}

        {isWorkFlow && <WorkFlowMain {...workFlowMainProps} />}

        {isSqlEditor && (
          <motion.div
            key="sql-editor"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            style={{ width: "100%" }}
          >
            <SqlEditor {...sqlEditorProps} />
          </motion.div>
        )}
      </AnimatePresence>
    </Box>
  );
};

export default Main;

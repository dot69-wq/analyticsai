import React, { useEffect } from "react";
import { Typography, Paper, Box, Button, Divider, Stack } from "@mui/material";
import { AnimatePresence, motion } from "framer-motion";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import EditIcon from "@mui/icons-material/Edit";
import { AxiosGet } from "@/api";
import { defaultFormData, formType, workFlowEdit } from "./SqlMainPage";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import { RootState } from "@/store/store";
import { useSelector } from "react-redux";

export type SqlQuery = {
  name: string;
  description: string;
  createdAt: string;
  type: string;
  id?: number | undefined;
};

export interface queryDataType {
  name: string;
}

interface workflowType {
  workFlowData: SqlQuery[];
  setIsSqlEditor: React.Dispatch<React.SetStateAction<boolean>>;
  setIsNewSql: React.Dispatch<React.SetStateAction<boolean>>;
  setIsWorkFlow: React.Dispatch<React.SetStateAction<boolean>>;
  setWorkFlowData: React.Dispatch<React.SetStateAction<SqlQuery[]>>;
  onWorkflowEdit: (id: number) => Promise<void>;
  setWorkFlowEditData: React.Dispatch<
    React.SetStateAction<workFlowEdit | null>
  >;
  setFormNameData: React.Dispatch<React.SetStateAction<formType>>;
}

const WorkFlowMain = (props: workflowType) => {
  const {
    workFlowData,
    setIsSqlEditor,
    setIsNewSql,
    setIsWorkFlow,
    setWorkFlowData,
    onWorkflowEdit,
    setWorkFlowEditData,
    setFormNameData,
  } = props;

  const user = useSelector((state: RootState) => state.loginState.user);

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });

  useEffect(() => {
    const getWorkflow = async () => {
      const res = await AxiosGet({
        endPoint: `/workflow/${user?.org_id}/${user?.email}`,
      });
      setWorkFlowData?.(res?.data);
    };

    getWorkflow();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        justifyContent: "center",
        bgcolor: "#f9f9f9",
        minHeight: "calc(100vh - 8rem)",
      }}
    >
      <AnimatePresence mode="wait">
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
              <Typography variant="h4" fontWeight={600}>
                <KeyboardBackspaceIcon
                  sx={{ mr: 2, verticalAlign: "middle", cursor: "pointer" }}
                  onClick={() => {
                    setIsNewSql(false);
                    setIsSqlEditor(false);
                    setIsWorkFlow(false);
                    setFormNameData(defaultFormData);
                  }}
                />
                Saved Workflow
              </Typography>
              <Box>
                <Button
                  variant="contained"
                  onClick={() => {
                    setIsSqlEditor(false);
                    setIsNewSql(true);
                    setIsWorkFlow(false);
                    setWorkFlowEditData?.(null);
                  }}
                  startIcon={<AddCircleIcon />}
                  sx={{
                    textTransform: "none",
                    borderRadius: 2,
                    px: 3,
                    py: 1,
                  }}
                >
                  New Workflow
                </Button>
              </Box>
            </Stack>

            <Divider />

            {/* List of saved SQLs */}
            {workFlowData.map((query: SqlQuery, index: number) => (
              <Paper
                key={index}
                elevation={3}
                sx={{
                  p: 3,
                  borderRadius: 3,
                  display: "flex",
                  flexDirection: "column",
                  gap: 1.5,
                }}
              >
                <Typography variant="h6" fontWeight={600}>
                  {query.name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {query.description}
                </Typography>

                <Stack direction="row" spacing={1} alignItems="center" mt={1}>
                  <Typography variant="caption" color="text.secondary">
                    Created on {formatDate(query.createdAt)}
                  </Typography>
                </Stack>

                <Box
                  sx={{ display: "flex", justifyContent: "flex-end", mt: 2 }}
                >
                  <Button
                    variant="outlined"
                    size="small"
                    onClick={() => {
                      setIsSqlEditor(false);
                      setIsNewSql(true);
                      setIsWorkFlow(false);
                      if (query?.id !== undefined) {
                        onWorkflowEdit(query?.id); // ✅ Safe now
                      }
                    }}
                    startIcon={<EditIcon />}
                    sx={{ textTransform: "none", borderRadius: 2, px: 2.5 }}
                  >
                    Edit
                  </Button>
                </Box>
              </Paper>
            ))}
          </Box>
        </motion.div>
      </AnimatePresence>
    </Box>
  );
};

export default WorkFlowMain;

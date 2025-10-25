import React, { useState } from "react";
import {
  Box,
  Stack,
  Typography,
} from "@mui/material";
import WorkflowMovement from "../../cardConnection/Connection";
import { dataBlock } from "../../NewWorkflow";
import EditScriptModal from "../../components/EditModal";

const TaskFlow: React.FC = () => {
  const [openEdit, setOpenEdit] = useState(false);
  const [workflowData, setWorkflowData] = useState<dataBlock[] | []>([]);

  console.log(setWorkflowData)

  const modalEditProp = {
    open: openEdit,
    onClose: () => setOpenEdit(false)
  }

  return (
    <Box
      sx={{
        background: "#FFFFFF17",
        // padding: "1.5rem",
        borderRadius: "8px",
        width: "100%",
        mt: 2
      }}
    >
      {/* Header */}
      <Stack direction="row" alignItems="center" spacing={1} sx={{ padding: "1.5rem 1.5rem 0 1.5rem" }}>
        <svg width="12" height="16" viewBox="0 0 12 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4.89053 10.5355L3.44147 9.08564C3.40194 9.04611 3.35835 9.01633 3.3107 8.99629C3.26305 8.97626 3.21431 8.96651 3.16449 8.96705C3.11468 8.96759 3.06269 8.97734 3.00854 8.99629C2.95439 9.01524 2.90728 9.04503 2.86721 9.08564C2.77786 9.17499 2.73319 9.27165 2.73319 9.37561C2.73319 9.47958 2.77786 9.57597 2.86721 9.66478L4.4373 11.2397C4.50769 11.3101 4.57998 11.3599 4.65417 11.3892C4.72835 11.4173 4.80904 11.4314 4.89622 11.4314C4.9834 11.4314 5.06408 11.4173 5.13827 11.3892C5.21246 11.361 5.28502 11.3112 5.35595 11.2397L8.63096 7.96392C8.71002 7.88486 8.75226 7.7901 8.75767 7.67963C8.76309 7.56916 8.72085 7.46926 8.63096 7.37991C8.54107 7.29056 8.4436 7.24589 8.33855 7.24589C8.2335 7.24589 8.13603 7.29056 8.04614 7.37991L4.89053 10.5355ZM1.3751 15.0573C1.00092 15.0573 0.688747 14.9322 0.438573 14.6821C0.188399 14.4319 0.0630415 14.1197 0.0625 13.7455V1.74856C0.0625 1.37492 0.187858 1.06301 0.438573 0.812841C0.689289 0.562667 1.00146 0.437309 1.3751 0.436768H7.23388C7.40879 0.436768 7.57882 0.471965 7.74398 0.542361C7.90914 0.612756 8.05047 0.707248 8.16797 0.825837L11.0442 3.70203C11.1617 3.82007 11.2559 3.9614 11.3268 4.12602C11.3978 4.29064 11.4332 4.46067 11.4332 4.63612V13.7447C11.4332 14.1184 11.3079 14.4305 11.0572 14.6813C10.8064 14.932 10.4948 15.0573 10.1223 15.0573H1.3751ZM7.37278 3.84173V1.24902H1.3751C1.25001 1.24902 1.13522 1.301 1.03071 1.40497C0.926196 1.50894 0.874212 1.62347 0.874753 1.74856V13.7455C0.874753 13.8701 0.926737 13.9846 1.03071 14.0891C1.13467 14.1936 1.2492 14.2456 1.37429 14.2451H10.1223C10.2468 14.2451 10.3613 14.1931 10.4658 14.0891C10.5703 13.9852 10.6223 13.8704 10.6218 13.7447V4.49803H8.02908C7.84009 4.49803 7.6836 4.43576 7.5596 4.31122C7.43559 4.18667 7.37332 4.03018 7.37278 3.84173Z" fill="white" />
        </svg>

        <Typography sx={{
          fontWeight: 700,
          fontSize: "13px",
        }}>
          Task Flow
        </Typography>
      </Stack>

      {/* Task Flow */}
      {/* <Stack direction="row" alignItems="center" spacing={4} justifyContent="center">
        {taskData.map((task, index) => (
          <Box key={index} sx={{ display: "flex", alignItems: "center" }}>

            <TaskFlowCard data={task} />
            {index !== taskData.length - 1 && (
              <Box sx={{ height: 1, minWidth: "2rem", mb: 3, borderTop: "1.9px dotted #00ADED" }} />
            )}
          </Box>
        ))}
      </Stack> */}

      <WorkflowMovement workflowData={workflowData} mode="view" />

      <EditScriptModal {...modalEditProp} />

    </Box>
  );
};

export default TaskFlow;

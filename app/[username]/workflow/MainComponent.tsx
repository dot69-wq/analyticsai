import { Box, Button, Divider, Typography } from '@mui/material'
import React, { useState } from 'react'
import WorkflowDashboard from './WorkflowWithoutData'
import WorkflowTable from './WorkflowData'
import NewWorkflow from './NewWorkflow'
import ViewWorkflowComponent from './view/ViewWorkflow'

const MainComponent = () => {
  const [workflowData, setWorkflowData] = useState([{}]);
  const [isNewWorkflow, setIsNewWorkflow] = useState(false);
  const [viewWorkflowState, setViewWorkflowState] = useState(false);

  console.log(setWorkflowData)

  const viewWorkflowProps = {
    setViewWorkflowState
  }

  return (
    <>
      {viewWorkflowState ? <ViewWorkflowComponent /> :
        <Box
          sx={{
            display: "flex",
            backgroundColor: "#262626",
            flexDirection: "column",
            m: "2rem",
            p: "1.5rem",
            borderRadius: "16px",
            height: "100%",
            minHeight: "calc(100vh - 4rem)",
          }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: "0.5rem" }}>
              <svg width="20" height="17" viewBox="0 0 20 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 7.308V13V1V7.308ZM11.577 15.231C11.937 15.231 12.245 15.103 12.501 14.847C12.757 14.5917 12.885 14.2837 12.885 13.923C12.885 13.563 12.757 13.255 12.501 12.999C12.245 12.7437 11.937 12.616 11.577 12.616C11.217 12.616 10.909 12.7437 10.653 12.999C10.397 13.2543 10.269 13.5623 10.269 13.923C10.269 14.2837 10.397 14.5917 10.653 14.847C10.909 15.1023 11.217 15.2303 11.577 15.231ZM17 7C17.36 7 17.668 6.872 17.924 6.616C18.18 6.36067 18.308 6.05267 18.308 5.692C18.308 5.332 18.18 5.024 17.924 4.768C17.6687 4.51267 17.3607 4.385 17 4.385C16.6393 4.385 16.3313 4.51267 16.076 4.768C15.82 5.024 15.692 5.332 15.692 5.692C15.692 6.052 15.82 6.36 16.076 6.616C16.332 6.872 16.64 7 17 7ZM3.5 5.5H8.77V4.5H3.5V5.5ZM3.5 9.5H8.77V8.5H3.5V9.5ZM1.616 14C1.15533 14 0.771 13.846 0.463 13.538C0.155 13.23 0.000666667 12.8453 0 12.384V1.616C0 1.15533 0.154333 0.771 0.463 0.463C0.771667 0.155 1.15567 0.000666667 1.615 0H16.385C16.845 0 17.229 0.154333 17.537 0.463C17.845 0.771667 17.9993 1.156 18 1.616H17C17 1.462 16.936 1.32067 16.808 1.192C16.68 1.06333 16.539 0.999333 16.385 1H1.615C1.46167 1 1.32067 1.064 1.192 1.192C1.06333 1.32 0.999333 1.46133 1 1.616V12.385C1 12.5383 1.064 12.6793 1.192 12.808C1.32 12.9367 1.461 13.0007 1.615 13H7.269V14H1.616ZM11.577 16.23C10.9363 16.23 10.3913 16.006 9.942 15.558C9.49333 15.1087 9.269 14.5637 9.269 13.923C9.269 13.363 9.44067 12.876 9.784 12.462C10.1267 12.0473 10.5577 11.785 11.077 11.675V9.308H16.5V7.94C15.9807 7.83 15.5497 7.568 15.207 7.154C14.8637 6.74 14.692 6.25267 14.692 5.692C14.692 5.05133 14.9167 4.50667 15.366 4.058C15.8147 3.60867 16.3593 3.384 17 3.384C17.6407 3.384 18.1857 3.60867 18.635 4.058C19.0843 4.50733 19.3087 5.052 19.308 5.692C19.308 6.252 19.1363 6.73933 18.793 7.154C18.4503 7.568 18.0193 7.83033 17.5 7.941V10.308H12.077V11.675C12.5963 11.7857 13.0273 12.048 13.37 12.462C13.7133 12.8753 13.885 13.3623 13.885 13.923C13.885 14.5643 13.6607 15.1093 13.212 15.558C12.7633 16.0067 12.2183 16.231 11.577 16.231" fill="white" />
              </svg>

              <Typography sx={{
                fontWeight: 700,
                fontSize: "16px",
                mt: 0.5

              }}>
                Workflow Orchestration Dashboard
              </Typography>
              {isNewWorkflow && <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }} > <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7.7168 4.87352L12.5903 9.74704L7.7168 14.6206" stroke="#A3A3A3" strokeWidth="1.62451" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
                <Typography sx={{
                  fontWeight: 400,
                  fontSize: "13.03px",
                  color: "#A3A3A3"
                }}>
                  Create New Workflow
                </Typography>
              </Box>
              }
            </Box>


            {!isNewWorkflow && workflowData?.length ? <Button onClick={() => setIsNewWorkflow(true)} sx={{ px: 3, bgcolor: "#0098D1", color: "#F5F5F5", textTransform: "capitalize" }} startIcon={<svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M10.5395 5.83551H6.2586V10.1164H4.83165V5.83551H0.550781V4.40855H4.83165V0.127686H6.2586V4.40855H10.5395V5.83551Z" fill="white" />
            </svg>
            }>New Workflow</Button> : null}


          </Box>
          {!isNewWorkflow && workflowData?.length && <Divider sx={{ color: "#A3A3A3" }} />}

          {!isNewWorkflow ? workflowData?.length ? <WorkflowTable {...viewWorkflowProps} /> : <WorkflowDashboard /> : null}
          {isNewWorkflow && <NewWorkflow />}
        </Box >}
    </>
  )
}

export default MainComponent
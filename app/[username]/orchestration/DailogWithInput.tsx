import * as React from "react";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { defaultFormData, formType, SqlQuery } from "./SqlMainPage";
import { AxiosGet, AxiosPatch, AxiosPost } from "@/api";
import { useDispatch, useSelector } from "react-redux";
import { showAlert } from "@/store/slices/alertSlice";
import { Edge } from "reactflow";
import { RootState } from "@/store/store";

interface DailogWithInputProps {
  open: boolean;
  handleClose: () => void;
  setSqlMasterData?: React.Dispatch<React.SetStateAction<SqlQuery[]>>;
  setWorkFlowData?: React.Dispatch<React.SetStateAction<SqlQuery[]>>;
  editorOrWorkflow: string;
  code?: string | undefined;
  workFlowPayload?: {
    name: string;
    // sqlData: SqlBlock[];
    edges: Edge[];
    id?: number;
  };
  formNameData: formType;
  setFormNameData: React.Dispatch<React.SetStateAction<formType>>;
}

export default function FormDialog(props: DailogWithInputProps) {
  const {
    open,
    handleClose,
    setSqlMasterData,
    setWorkFlowData,
    editorOrWorkflow,
    code,
    workFlowPayload,
    formNameData,
    setFormNameData,
  } = props;

  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.loginState.user);

  const onSave = async () => {
    if (editorOrWorkflow === "editor") {
      try {
        const payload = {
          sql: code,
          description: formNameData.description,
          type: "sql",
        };
        await AxiosPost({
          endPoint: `/${user?.org_id}/${user?.email}/${formNameData.recordName}/save-sql`,
          payload,
        });

        dispatch(showAlert({ message: "Record Saved ", severity: "success" }));
        const res = await AxiosGet({
          endPoint: `/${user?.org_id}/${user?.email}/list-sqls`,
        });
        setSqlMasterData?.(res?.data?.files);
      } catch (e) {
        console.log(`e`, e);
        dispatch(
          showAlert({ message: "Something went wrong ", severity: "error" })
        );
      }
    } else if (editorOrWorkflow === "workflow") {
      try {
        const payload = {
          ...workFlowPayload,
          name: formNameData.recordName,
          description: formNameData.description,
          type: "workflow",
        };
        if (typeof payload?.id === "number") {
          await AxiosPatch({
            endPoint: `/workflow/${user?.org_id}/${user?.email}/${payload?.id}`,
            payload,
          });
        } else {
          await AxiosPost({
            endPoint: `/workflow/${user?.org_id}/${user?.email}/save`,
            payload,
          });
        }

        dispatch(showAlert({ message: "Record Saved ", severity: "success" }));
        const res = await AxiosGet({
          endPoint: `/workflow/${user?.org_id}/${user?.email}`,
        });
        setWorkFlowData?.(res?.data);
      } catch (e) {
        console.log(`e`, e);
        dispatch(
          showAlert({ message: "Something went wrong ", severity: "error" })
        );
      }
    }

    setFormNameData(defaultFormData);
    handleClose();
  };

  const onChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setFormNameData((prev) => ({ ...prev, [name]: value }));
  };

  React.useEffect(() => {}, []);

  return (
    <React.Fragment>
      <Dialog
        open={open}
        onClose={handleClose}
        // slotProps={{
        //   paper: {
        //     component: "form",
        //     onSubmit: (event: React.FormEvent<HTMLFormElement>) => {
        //       event.preventDefault();za  `
        //         console.log(`ftghjk`)
        //       handleClose();
        //     },
        //   },
        // }}
      >
        <DialogTitle>
          {editorOrWorkflow === "editor" ? "Save SQL" : "Save Workflow"}
        </DialogTitle>
        <DialogContent>
          <DialogContentText>
            Fill the details and click on save to continue.
          </DialogContentText>
          <TextField
            autoFocus
            required
            margin="dense"
            id="name"
            name="recordName"
            label={editorOrWorkflow === "editor" ? "Sql Name" : "Workflow Name"}
            type="text"
            fullWidth
            variant="standard"
            value={formNameData?.recordName}
            onChange={onChange}
          />
          <TextField
            autoFocus
            required
            margin="dense"
            id="name"
            name="description"
            label="Description"
            type="text"
            fullWidth
            variant="standard"
            value={formNameData?.description}
            onChange={onChange}
          />
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => {
              handleClose();
              setFormNameData(defaultFormData);
            }}
          >
            Cancel
          </Button>
          <Button onClick={onSave}>Save</Button>
        </DialogActions>
      </Dialog>
    </React.Fragment>
  );
}

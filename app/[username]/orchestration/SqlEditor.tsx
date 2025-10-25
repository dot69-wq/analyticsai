import React, { useEffect, useRef, useState } from "react";
import { Box } from "@mui/material";
import { setCollapsed } from "@/store/slices/globalSidebarState";
import { useDispatch, useSelector } from "react-redux";
import { formType, SqlQuery } from "./SqlMainPage";
import { AxiosGet, AxiosPost } from "@/api";
import { RootState } from "@/store/store";
import { showAlert } from "@/store/slices/alertSlice";
import DatabaseSidebar from "@/app/[username]/orchestration/CustomSideBar";
import AIAssistant from "./AiAssistent";
import SqlEditorComponent from "./SqlEditorComponent"

interface sqlEditorType {
  setIsNewSql: React.Dispatch<React.SetStateAction<boolean>>;
  setIsSqlEditor: React.Dispatch<React.SetStateAction<boolean>>;
  openSidebar: boolean;
  setOpenSidebar: React.Dispatch<React.SetStateAction<boolean>>;
  sqlMasterData: SqlQuery[];
  setSqlMasterData: React.Dispatch<React.SetStateAction<SqlQuery[]>>;
  workFlowData: SqlQuery[];
  setWorkFlowData: React.Dispatch<React.SetStateAction<SqlQuery[]>>;
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setIsWorkFlow: React.Dispatch<React.SetStateAction<boolean>>;
  formNameData: formType;
  setFormNameData: React.Dispatch<React.SetStateAction<formType>>;
}

export interface defaultType {
  [key: string]: string | number; // 👈 index signature
}

export interface resultDataType {
  key: string[];
  data: defaultType[];
}

export default function SQLEditor(props: sqlEditorType) {
  const {
    // setIsNewSql,
    // setIsSqlEditor,
    openSidebar,
    // setOpenSidebar,
    // sqlMasterData,
    setSqlMasterData,
    // workFlowData,
    // setWorkFlowData,
    // open,
    setOpen,
    // setIsWorkFlow,
    // formNameData,
    // setFormNameData,
  } = props;
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.loginState.user);



  // const [resultData, setResultData] = useState<resultDataType>({
  //   key: [],
  //   data: [],
  // });

  const [sidebarWidth, setSidebarWidth] = useState(320);
  const [editorWidth, setEditorWidth] = useState(window.innerWidth - 400);

  const editorWidthRef = useRef(editorWidth);
  const sidebarWidthRef = useRef(sidebarWidth);


  const containerRef = useRef<HTMLDivElement>(null); // for SqlEditorComponent
  const sidebarRef = useRef<HTMLDivElement>(null);    // for DatabaseSidebar

  const [isManuallyResizing, setIsManuallyResizing] = useState(false);

  const [code, setCode] = useState<string | undefined>("// Start coding!");
  const [isAiAssistent, setIsAiAssistent] = useState(false);
  const [isResult, setIsResult] = useState(false);

  const handleChange = (value: string | undefined) => {
    console.log("mnm",value)
    setCode(value);
  };

  // const handleClose = () => {
  //   setOpen(false);
  // };

  useEffect(() => {
    const getSql = async () => {
      const res = await AxiosGet({
        endPoint: `/${user?.org_id}/${user?.email}/list-sqls`,
      });
      setSqlMasterData?.(res?.data?.files);
    };

    getSql();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    dispatch(setCollapsed(true));
  }, [dispatch]);

  const addData = () => {
    setOpen(true);
  };

  const onRun = async () => {
    setIsResult(true)
    const payload = {
      type: "mysql",
      mode: "stream",
      sql: code,
    };

    try {
      const res = await AxiosPost({
        endPoint: `/mamta/anjulk/db-query`,
        payload,
      });

      if (res?.data?.error) {
        dispatch(
          showAlert({
            message: res?.data?.error,
            severity: "error",
            autoClose: 7000,
          })
        );
      } else {
        const keyArr: string[] = [];

        Object.keys(res?.data?.[0])?.forEach((key) => {
          keyArr.push(key);
        });

        //const dataArray = res?.data;

        // setResultData((prev) => ({
        //   key: keyArr,
        //   data: [...prev.data, ...dataArray],
        // }));
      }
    } catch (err) {
      dispatch(
        showAlert({
          message: (err as Error).message,
          severity: "error",
        })
      );
    }
  };

  // const sideBarProps = {
  //   openSidebar,
  //   setOpenSidebar,
  //   sqlMasterData,
  //   setSqlMasterData,
  //   workFlowData,
  //   setWorkFlowData,
  //   editorOrWorkflow: "editor",
  // };

  // const dailogProps = {
  //   open,
  //   handleClose,
  //   setSqlMasterData,
  //   editorOrWorkflow: "editor",
  //   code,
  //   formNameData,
  //   setFormNameData,
  // };

  // const baseProps = {
  //   resultData,
  //   setResultData,
  // };


  useEffect(() => {
    if (!isAiAssistent && !isManuallyResizing) {
      const availableWidth = window.innerWidth - sidebarWidth - 80;
      setEditorWidth(availableWidth);

      // ✅ Reset manually applied inline styles
      if (containerRef.current) {
        containerRef.current.style.width = '';
        containerRef.current.style.flex = '';
        containerRef.current.style.minWidth = '';
      }
    }

  }, [isAiAssistent, isManuallyResizing, sidebarWidth]);


  const sqlEditorComponentProps = {
    openSidebar,
    onRun,
    handleChange,
    code,
    addData,
    setIsAiAssistent,
    isAiAssistent,
    isResult,
    sidebarWidth,
    setSidebarWidth,
    editorWidth: isAiAssistent ? editorWidth : undefined,
    setEditorWidth,
    containerRef,
    sidebarRef,
    editorWidthRef,
    sidebarWidthRef,
    setIsManuallyResizing,

  }

  return (

    <Box sx={{ display: "flex", width: "100%", height: "100vh" }}>
      <Box
        ref={sidebarRef}
        sx={{
          width: `${sidebarWidth < 320 ? 320 : sidebarWidth}px`,
          minWidth: "320px",
          flexShrink: 0,
          transition: isManuallyResizing ? 'none' : 'width 0.2s ease',
          transform: 'translateZ(0)', // Force GPU compositing
          willChange: 'width',

        }}
      >
        <DatabaseSidebar isAiAssistent={isAiAssistent} />
      </Box>

      <Box sx={{ display: "flex", flex: 1 }}>
        <Box
          ref={containerRef}
          sx={{
            flex: !isAiAssistent && !isManuallyResizing ? 1 : "0 0 auto",
            width: isAiAssistent || isManuallyResizing ? `${editorWidth}px` : "100%",
            minWidth: "350px",
            position: "relative",
            transition: isManuallyResizing ? 'none' : 'width 0.2s ease',
            maxWidth: isAiAssistent ? window.innerWidth - (320 + 80 + 320) : window.innerWidth - (320 + 80),
            transform: 'translateZ(0)', // Force GPU compositing
            willChange: 'width',
          }}
        >
          <SqlEditorComponent {...sqlEditorComponentProps} />
        </Box>

        {isAiAssistent && (
          <Box sx={{ flex: 1, minWidth: "320px" }}>
            <AIAssistant setIsAiAssistent={setIsAiAssistent} />
          </Box>
        )}
      </Box>
    </Box>



  );
}

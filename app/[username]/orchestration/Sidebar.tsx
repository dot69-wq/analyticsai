import React, { useState, useEffect, Dispatch, SetStateAction } from "react";
import {
  Box,
  Button,
  List,
  Typography,
  Collapse,
  Tooltip,
  ListItem,
  ListItemProps,
  InputBase,
  useTheme,
} from "@mui/material";
import StorageIcon from "@mui/icons-material/Storage";
import SchemaIcon from "@mui/icons-material/Schema";
import TableChartIcon from "@mui/icons-material/TableChart";
import MenuIcon from "@mui/icons-material/Menu";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import SearchIcon from "@mui/icons-material/Search";
import { styled } from "@mui/material/styles";
import { forwardRef } from "react";
import { Delete, Edit } from "@mui/icons-material";
import { handleDialogOpen } from "@/store/slices/dialogSlice";
import { useDispatch, useSelector } from "react-redux";
import { SqlQuery } from "./SqlMainPage";
import { AxiosDelete, AxiosGet } from "@/api";
import { showAlert } from "@/store/slices/alertSlice";
import { RootState } from "@/store/store";

// ---------------------- Types ----------------------
type DatabaseSchema = {
  name: string;
  schemas: {
    name: string;
    tables: string[];
  }[];
};

type MenuItem = {
  label: string;
  //  icon?: React.ReactNode;
  children?: MenuItem[];
};

// ---------------------- API Simulated ----------------------
const fetchDatabases = async (): Promise<DatabaseSchema[]> => {
  return [
    {
      name: "Databases1",
      schemas: [
        { name: "Schema1", tables: ["Table1", "Table2"] },
        { name: "Schema2", tables: ["Table1", "Table2"] },
      ],
    },
    {
      name: "Databases2",
      schemas: [
        { name: "Schema1", tables: ["Table1", "Table2"] },
        { name: "Schema3", tables: ["Table1", "Table2"] },
      ],
    },
  ];
};

// ---------------------- Transformer ----------------------
function generateMenuFrom(databases: DatabaseSchema[]): MenuItem[] {
  return databases.map((db) => ({
    label: db.name,
    icon: <StorageIcon fontSize="small" />,
    children: db.schemas.map((schema) => ({
      label: schema.name,
      icon: <SchemaIcon fontSize="small" />,
      children: schema.tables.map((table) => ({
        label: table,
        icon: <TableChartIcon fontSize="small" />,
      })),
    })),
  }));
}

function filterMenuItems(items: MenuItem[], term: string): MenuItem[] {
  if (!term) return items;
  const lowerTerm = term.toLowerCase();

  return items
    .map((item) => {
      const children = item.children
        ? filterMenuItems(item.children, term)
        : [];
      const isMatch = item.label.toLowerCase().includes(lowerTerm);

      if (isMatch) {
        return {
          ...item,
          children: item.children || [], // show all children if parent matches
        };
      } else if (children.length > 0) {
        return {
          ...item,
          children,
        };
      }
      return null;
    })
    .filter(Boolean) as MenuItem[];
}

// ---------------------- Styled Component ----------------------
const StyledListItemComponent = forwardRef<
  HTMLLIElement,
  ListItemProps & { selected?: boolean }
>(function StyledListItemComponent({ children, sx, selected, ...rest }, ref) {
  return (
    <ListItem
      ref={ref}
      {...rest}
      sx={{
        display: "flex",
        alignItems: "center",
        px: 2,
        py: 1,
        borderRadius: 2,
        cursor: "pointer",
        bgcolor: selected ? "#f1f3f5" : "transparent",
        color: "#1e1e1e",
        fontSize: "0.875rem",
        fontWeight: selected ? 600 : 400,
        "&:hover": {
          backgroundColor: "#f1f3f5",
        },
        ...sx,
      }}
    >
      {children}
    </ListItem>
  );
});

const StyledListItem = styled(StyledListItemComponent)<ListItemProps>({});

interface SidebarType {
  openSidebar: boolean;
  setOpenSidebar: Dispatch<SetStateAction<boolean>>;
  sqlMasterData: SqlQuery[];
  setSqlMasterData: React.Dispatch<React.SetStateAction<SqlQuery[]>>;
  editorOrWorkflow: string;
  workFlowData: SqlQuery[];
  setWorkFlowData: React.Dispatch<React.SetStateAction<SqlQuery[]>>;
}

// ---------------------- Component ----------------------
export default function Sidebar(props: SidebarType) {
  const {
    openSidebar,
    setOpenSidebar,
    sqlMasterData,
    setSqlMasterData,
    workFlowData,
    setWorkFlowData,
    editorOrWorkflow,
  } = props;
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.loginState.user);

  const theme = useTheme();
  const isDarkMode = theme.palette.mode === "dark";

  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("sidebarOpen");
    if (saved !== null) setOpenSidebar(JSON.parse(saved));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    localStorage.setItem("sidebarOpen", JSON.stringify(openSidebar));
  }, [openSidebar]);

  useEffect(() => {
    fetchDatabases().then((data) => {
      setMenuItems(generateMenuFrom(data));
    });
  }, []);

  const toggleExpand = (label: string) => {
    setExpanded((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  const renderItem = (item: MenuItem, level = 0) => {
    const isExpandable = Array.isArray(item.children);
    const isExpanded = expanded[item.label] ?? Boolean(searchTerm);
    const isSelected = selectedItem === item.label;

    return (
      <Box key={item.label}>
        <StyledListItem
          onClick={() => {
            if (isExpandable) toggleExpand(item.label);
            else setSelectedItem(item.label);
          }}
          selected={isSelected}
          sx={{ pl: 2 + level * 2 }}
        >
          {isExpandable && (
            <Box sx={{ mr: 1 }}>
              {isExpanded ? (
                <KeyboardArrowDownIcon fontSize="small" />
              ) : (
                <KeyboardArrowRightIcon fontSize="small" />
              )}
            </Box>
          )}
          {/*item.icon && <Box sx={{ mr: 1 }}>{item.icon}</Box> */}
          <Typography variant="body2">{item.label}</Typography>
        </StyledListItem>
        {isExpandable && isExpanded && (
          <Collapse in={true} timeout="auto" unmountOnExit>
            {item.children!.map((child) => renderItem(child, level + 1))}
          </Collapse>
        )}
      </Box>
    );
  };

  const filteredMenuItems = filterMenuItems(menuItems, searchTerm);

  const deleteRec = async (index: number, type: string) => {
    const updatedData = JSON.parse(
      JSON.stringify(type === "sql" ? sqlMasterData : workFlowData)
    );
    updatedData?.splice(index, 1);
    if (type === "sql") {
      setSqlMasterData?.(updatedData);
    } else if (type === "workflow") {
      setWorkFlowData?.(updatedData);
      try {
        await AxiosDelete({
          endPoint: `/workflow/${user?.org_id}/${user?.email}/${index}`,
        });
        dispatch(showAlert({ message: "Record Delete ", severity: "info" }));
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
  };

  const handleDelete = (index: number, type: string) => {
    dispatch(
      handleDialogOpen({
        message: "Are you sure you want to delete?",
        func: () => deleteRec(index, type),
        index,
      })
    );
  };

  return (
    <Box
      sx={{
        width: openSidebar ? "280px" : "64px",
        borderRight: `1px solid ${isDarkMode ? "#424242" : "#e0e0e0"}`,
        height: "calc(100vh - 5.5rem)",
        bgcolor: isDarkMode ? "#121212" : "#ffffff",
        fontFamily: "Inter, sans-serif",
        fontSize: "14px",
        color: theme.palette.text.primary,
        pt: 2,
        position: "sticky",
        display: "flex",
        flexDirection: "column",
        transition: "all 0.3s ease",
      }}
    >
      {/* Upper section */}
      <Box
        sx={{
          minHeight: "50%",
          maxHeight: "70%",
          overflowY: "auto",
          flexShrink: 0,
          display: "flex",
          flexDirection: "column",
          borderBottom: `1px solid ${isDarkMode ? "#424242" : "#e0e0e0"}`,
        }}
      >
        <Box sx={{ height: "7rem", flexShrink: 0 }}>
          {/* Header content */}
          <Box
            sx={{
              px: 2,
              pb: 2,
              display: "flex",
              justifyContent: openSidebar ? "space-between" : "center",
              alignItems: "center",
            }}
          >
            {openSidebar && (
              <Typography
                variant="h6"
                fontSize="0.95rem"
                color={theme.palette.text.primary}
              >
                Database Navigator
              </Typography>
            )}
            <Tooltip
              title={openSidebar ? "Collapse" : "Expand"}
              placement="right"
            >
              <Button
                onClick={() => setOpenSidebar(!openSidebar)}
                size="small"
                sx={{
                  minWidth: 0,
                  color: theme.palette.text.primary,
                }}
              >
                <MenuIcon />
              </Button>
            </Tooltip>
          </Box>
          {openSidebar && (
            <Box sx={{ px: 2, pb: 1 }}>
              <InputBase
                placeholder="Search tables..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                fullWidth
                sx={{
                  fontSize: 14,
                  px: 1.5,
                  py: 0.5,
                  bgcolor: isDarkMode ? "#424242" : "#f3f4f6",
                  borderRadius: 1,
                  display: "flex",
                  alignItems: "center",
                  color: theme.palette.text.primary,
                  "& input::placeholder": {
                    color: theme.palette.text.secondary,
                    opacity: 1,
                  },
                }}
                startAdornment={
                  <SearchIcon
                    sx={{
                      fontSize: 18,
                      mr: 1,
                      color: theme.palette.text.secondary,
                    }}
                  />
                }
              />
            </Box>
          )}
        </Box>

        {openSidebar && (
          <Box sx={{ flex: 1, minHeight: 0, overflowY: "auto", py: 1 }}>
            <List disablePadding>
              {filteredMenuItems.map((item) => renderItem(item))}
            </List>
          </Box>
        )}
      </Box>

      {/* Lower section */}
      <Box
        sx={{
          flex: 1,
          minHeight: "30%",
          overflowY: "auto",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {openSidebar && editorOrWorkflow === "workflow" && (
          <Box
            sx={{
              flex: 1,
              minHeight: 0,
              pt: 2,
              px: 2,
              pb: 1,
              overflowY: "auto",
            }}
          >
            {workFlowData && workFlowData?.length > 0 && (
              <>
                <Box
                  sx={{
                    backgroundColor: isDarkMode ? "#121212" : "#fff",
                    zIndex: 1,
                    pb: 1,
                  }}
                >
                  <Typography
                    variant="h6"
                    fontSize="0.95rem"
                    color={theme.palette.text.primary}
                  >
                    Saved Workflow
                  </Typography>
                </Box>

                <Box
                  sx={{
                    overflowY: "auto",
                    height: "calc(100% - 2.5rem)",
                    mt: 1,
                  }}
                >
                  {workFlowData.map((e, index) => (
                    <Box
                      sx={{
                        display: "flex",
                        width: "100%",
                        justifyContent: "space-between",
                        mt: 2,
                      }}
                      key={index}
                    >
                      <Typography
                        sx={{
                          margin: 0,
                          fontWeight: 400,
                          fontSize: "0.875rem",
                          lineHeight: 1.43,
                          color: theme.palette.text.primary,
                        }}
                      >
                        {e?.name}
                      </Typography>
                      <span>
                        <Edit
                          sx={{
                            mr: 1,
                            cursor: "pointer",
                            color: theme.palette.text.secondary,
                          }}
                        />
                        <Delete
                          sx={{
                            cursor: "pointer",
                            color: theme.palette.text.secondary,
                          }}
                          onClick={() => {
                            if (e?.id) {
                              handleDelete(e?.id, e?.type);
                            }
                          }}
                        />
                      </span>
                    </Box>
                  ))}
                </Box>
              </>
            )}
          </Box>
        )}

        {openSidebar && editorOrWorkflow === "editor" && (
          <Box
            sx={{
              flex: 1,
              minHeight: 0,
              pt: 2,
              px: 2,
              pb: 1,
              overflowY: "auto",
            }}
          >
            {openSidebar && editorOrWorkflow === "editor" && (
              <Box
                sx={{
                  flex: 1,
                  minHeight: 0,
                  pt: 2,
                  position: "relative",
                  px: 2,
                  pb: 1,
                  overflowY: "auto",
                }}
              >
                {sqlMasterData && sqlMasterData?.length > 0 && (
                  <>
                    <Box
                      sx={{
                        backgroundColor: isDarkMode ? "#121212" : "#fff",
                        zIndex: 1,
                        pb: 1,
                      }}
                    >
                      <Typography
                        variant="h6"
                        fontSize="0.95rem"
                        color={theme.palette.text.primary}
                      >
                        Saved SQL
                      </Typography>
                    </Box>

                    <Box
                      sx={{
                        overflowY: "auto",
                        height: "calc(100% - 2.5rem)",
                        mt: 1,
                      }}
                    >
                      {sqlMasterData.map((e, index) => (
                        <Box
                          sx={{
                            display: "flex",
                            width: "100%",
                            justifyContent: "space-between",
                            mt: 2,
                          }}
                          key={index}
                        >
                          <Typography
                            sx={{
                              margin: 0,
                              fontWeight: 400,
                              fontSize: "0.875rem",
                              lineHeight: 1.43,
                              color: theme.palette.text.primary,
                            }}
                          >
                            {e?.name}
                          </Typography>
                          <span>
                            <Edit
                              sx={{
                                mr: 1,
                                cursor: "pointer",
                                color: theme.palette.text.secondary,
                              }}
                            />
                            <Delete
                              sx={{
                                cursor: "pointer",
                                color: theme.palette.text.secondary,
                              }}
                              onClick={() => handleDelete(index, e?.type)}
                            />
                          </span>
                        </Box>
                      ))}
                    </Box>
                  </>
                )}
              </Box>
            )}
          </Box>
        )}
      </Box>
    </Box>
  );
}

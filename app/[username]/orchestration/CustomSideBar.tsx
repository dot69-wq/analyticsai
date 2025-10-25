import React, { useState } from "react";
import {
  Box,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Collapse,
  ToggleButtonGroup,
  ToggleButton,
  InputAdornment,
  TextField,
} from "@mui/material";
import { ExpandLess, ExpandMore } from "@mui/icons-material";
import DatabaseBrowser from "./Worksheet";

interface DatabaseItem {
  name: string;
  icon: React.ReactNode;
  children?: DatabaseItem[];
}

type OpenItemsState = Record<string, boolean>;

interface type {
  isAiAssistent: boolean
}

const DatabaseSidebar = (props: type) => {
  const { isAiAssistent } = props;
  const [alignment, setAlignment] = React.useState("databases");

  const [openItems, setOpenItems] = useState<OpenItemsState>({});

  const handleChange = (
    _: React.MouseEvent<HTMLElement>,
    newAlignment: string
  ) => {
    setAlignment(newAlignment);
  };

  const handleClick = (path: string) => {
    setOpenItems((prev: Record<string, boolean>) => ({
      ...prev,
      [path]: !prev[path],
    }));
  };

  const databases = [
    {
      name: "ecommerce.db",
      icon: (
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M8.01366 7.34666C9.50077 7.34666 10.7612 7.11955 11.795 6.66533C12.8292 6.21155 13.3463 5.66066 13.3463 5.01266C13.3463 4.36466 12.8292 3.81377 11.795 3.35999C10.7608 2.90622 9.50033 2.67955 8.01366 2.67999C6.52699 2.68044 5.2641 2.9071 4.22499 3.35999C3.18588 3.81288 2.66655 4.36399 2.66699 5.01333C2.66744 5.66266 3.18677 6.21333 4.22499 6.66533C5.26321 7.11733 6.52588 7.34422 8.01299 7.34599M8.00033 8.37199C8.54121 8.37199 9.09144 8.32888 9.65099 8.24266C10.2105 8.15688 10.7363 8.02977 11.2283 7.86133C11.7203 7.69288 12.1537 7.48422 12.5283 7.23533C12.903 6.98644 13.1757 6.69866 13.3463 6.37199V8.34599C13.1757 8.67266 12.903 8.96044 12.5283 9.20933C12.1541 9.45866 11.7208 9.66755 11.2283 9.83599C10.7363 10.0044 10.2105 10.1315 9.65099 10.2173C9.09144 10.3031 8.54121 10.346 8.00033 10.346C7.45944 10.346 6.90921 10.3031 6.34966 10.2173C5.7901 10.1315 5.26633 10.0044 4.77833 9.83599C4.29033 9.66755 3.85921 9.45866 3.48499 9.20933C3.11077 8.95999 2.8381 8.67244 2.66699 8.34666V6.37199C2.83766 6.69822 3.11033 6.98599 3.48499 7.23533C3.85921 7.48422 4.29033 7.6931 4.77833 7.86199C5.26633 8.02999 5.7901 8.1571 6.34966 8.24333C6.90921 8.32955 7.45944 8.37244 8.00033 8.37199ZM8.00033 11.372C8.54121 11.372 9.09144 11.3291 9.65099 11.2433C10.2101 11.1571 10.7359 11.0298 11.2283 10.8613C11.7208 10.6929 12.1541 10.4842 12.5283 10.2353C12.9025 9.98644 13.1752 9.69866 13.3463 9.37199V11.3333C13.1757 11.66 12.903 11.9478 12.5283 12.1967C12.1541 12.4455 11.7208 12.6544 11.2283 12.8233C10.7363 12.9918 10.2105 13.1189 9.65099 13.2047C9.09144 13.2904 8.54121 13.3333 8.00033 13.3333C7.45944 13.3333 6.90921 13.2904 6.34966 13.2047C5.7901 13.1189 5.26633 12.9918 4.77833 12.8233C4.29033 12.6549 3.85921 12.446 3.48499 12.1967C3.11077 11.9473 2.8381 11.6595 2.66699 11.3333V9.37199C2.8381 9.69822 3.11077 9.98599 3.48499 10.2353C3.85921 10.4847 4.29033 10.6935 4.77833 10.862C5.26633 11.0304 5.7901 11.1575 6.34966 11.2433C6.90921 11.3291 7.45944 11.372 8.00033 11.372Z"
            fill="#A3A3A3"
          />
        </svg>
      ),
      children: [
        {
          name: "public (schema)",
          icon: (
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M3.41435 8.93866C3.33079 8.87377 3.28746 8.78844 3.28435 8.68266C3.28124 8.57688 3.32168 8.48733 3.40568 8.41399C3.4679 8.36777 3.53701 8.34466 3.61301 8.34466C3.68901 8.34466 3.75835 8.36777 3.82101 8.41399L7.74435 11.4487C7.82124 11.5087 7.90657 11.5387 8.00035 11.5387C8.09412 11.5387 8.17968 11.5087 8.25701 11.4487L12.1797 8.41399C12.2419 8.36777 12.3112 8.34466 12.3877 8.34466C12.4641 8.34466 12.5332 8.36777 12.595 8.41399C12.679 8.48777 12.7195 8.57733 12.7163 8.68266C12.7132 8.78799 12.6699 8.87333 12.5863 8.93866L8.66301 11.9773C8.46168 12.132 8.24079 12.2093 8.00035 12.2093C7.7599 12.2093 7.53901 12.132 7.33768 11.9773L3.41435 8.93866ZM7.33768 9.43066L4.17101 6.97266C3.89457 6.75755 3.75635 6.47599 3.75635 6.12799C3.75635 5.77999 3.89457 5.49844 4.17101 5.28333L7.33768 2.82599C7.53901 2.67133 7.7599 2.59399 8.00035 2.59399C8.24079 2.59399 8.46168 2.67133 8.66301 2.82599L11.8297 5.28333C12.1061 5.49888 12.2443 5.78044 12.2443 6.12799C12.2443 6.47555 12.1061 6.75733 11.8297 6.97333L8.66301 9.43066C8.46168 9.58533 8.24079 9.66266 8.00035 9.66266C7.7599 9.66266 7.53901 9.58533 7.33768 9.43066Z"
                fill="#A3A3A3"
              />
            </svg>
          ),
          children: [
            {
              name: "users",
              icon: (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M2.66699 5.66667V2.66667H13.3337V5.66667H2.66699ZM2.66699 13.3333V6.33334H5.25699V13.3333H2.66699ZM10.7443 13.3333V6.33334H13.3337V13.3333H10.7443ZM5.92366 13.3333V6.33334H10.077V13.3333H5.92366Z"
                    fill="#A3A3A3"
                  />
                </svg>
              ),
              children: [
                {
                  name: "id (INT)",
                  icon: (
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.66699 12V4H5.88366V12H2.66699ZM6.39633 12V4H9.60033V12H6.39633ZM10.113 12V4H13.3297V12H10.113Z"
                        fill="#A3A3A3"
                      />
                    </svg>
                  ),
                },
                {
                  name: "name (VARCHAR)",
                  icon: (
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.66699 12V4H5.88366V12H2.66699ZM6.39633 12V4H9.60033V12H6.39633ZM10.113 12V4H13.3297V12H10.113Z"
                        fill="#A3A3A3"
                      />
                    </svg>
                  ),
                },
                {
                  name: "email (VARCHAR)",
                  icon: (
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.66699 12V4H5.88366V12H2.66699ZM6.39633 12V4H9.60033V12H6.39633ZM10.113 12V4H13.3297V12H10.113Z"
                        fill="#A3A3A3"
                      />
                    </svg>
                  ),
                },
                {
                  name: "created_at (DATE)",
                  icon: (
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.66699 12V4H5.88366V12H2.66699ZM6.39633 12V4H9.60033V12H6.39633ZM10.113 12V4H13.3297V12H10.113Z"
                        fill="#A3A3A3"
                      />
                    </svg>
                  ),
                },
              ],
            },
            {
              name: "orders",
              icon: (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M2.66699 5.66667V2.66667H13.3337V5.66667H2.66699ZM2.66699 13.3333V6.33334H5.25699V13.3333H2.66699ZM10.7443 13.3333V6.33334H13.3337V13.3333H10.7443ZM5.92366 13.3333V6.33334H10.077V13.3333H5.92366Z"
                    fill="#A3A3A3"
                  />
                </svg>
              ),
              children: [
                {
                  name: "order_id (INT)",
                  icon: (
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.66699 12V4H5.88366V12H2.66699ZM6.39633 12V4H9.60033V12H6.39633ZM10.113 12V4H13.3297V12H10.113Z"
                        fill="#A3A3A3"
                      />
                    </svg>
                  ),
                },
                {
                  name: "user_id (INT)",
                  icon: (
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.66699 12V4H5.88366V12H2.66699ZM6.39633 12V4H9.60033V12H6.39633ZM10.113 12V4H13.3297V12H10.113Z"
                        fill="#A3A3A3"
                      />
                    </svg>
                  ),
                },
                {
                  name: "product (VARCHAR)",
                  icon: (
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.66699 12V4H5.88366V12H2.66699ZM6.39633 12V4H9.60033V12H6.39633ZM10.113 12V4H13.3297V12H10.113Z"
                        fill="#A3A3A3"
                      />
                    </svg>
                  ),
                },
                {
                  name: "amount (DECIMAL)",
                  icon: (
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.66699 12V4H5.88366V12H2.66699ZM6.39633 12V4H9.60033V12H6.39633ZM10.113 12V4H13.3297V12H10.113Z"
                        fill="#A3A3A3"
                      />
                    </svg>
                  ),
                },
                {
                  name: "order_date (DATE)",
                  icon: (
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.66699 12V4H5.88366V12H2.66699ZM6.39633 12V4H9.60033V12H6.39633ZM10.113 12V4H13.3297V12H10.113Z"
                        fill="#A3A3A3"
                      />
                    </svg>
                  ),
                },
              ],
            },
            {
              name: "products",
              icon: (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M2.66699 5.66667V2.66667H13.3337V5.66667H2.66699ZM2.66699 13.3333V6.33334H5.25699V13.3333H2.66699ZM10.7443 13.3333V6.33334H13.3337V13.3333H10.7443ZM5.92366 13.3333V6.33334H10.077V13.3333H5.92366Z"
                    fill="#A3A3A3"
                  />
                </svg>
              ),
              children: [
                {
                  name: "product_id (INT)",
                  icon: (
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.66699 12V4H5.88366V12H2.66699ZM6.39633 12V4H9.60033V12H6.39633ZM10.113 12V4H13.3297V12H10.113Z"
                        fill="#A3A3A3"
                      />
                    </svg>
                  ),
                },
                {
                  name: "name (VARCHAR)",
                  icon: (
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.66699 12V4H5.88366V12H2.66699ZM6.39633 12V4H9.60033V12H6.39633ZM10.113 12V4H13.3297V12H10.113Z"
                        fill="#A3A3A3"
                      />
                    </svg>
                  ),
                },
                {
                  name: "price (DECIMAL)",
                  icon: (
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.66699 12V4H5.88366V12H2.66699ZM6.39633 12V4H9.60033V12H6.39633ZM10.113 12V4H13.3297V12H10.113Z"
                        fill="#A3A3A3"
                      />
                    </svg>
                  ),
                },
                {
                  name: "stock (INT)",
                  icon: (
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.66699 12V4H5.88366V12H2.66699ZM6.39633 12V4H9.60033V12H6.39633ZM10.113 12V4H13.3297V12H10.113Z"
                        fill="#A3A3A3"
                      />
                    </svg>
                  ),
                },
              ],
            },
          ],
        },
      ],
    },
    {
      name: "healthcare.db",
      icon: (
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M8.01366 7.34666C9.50077 7.34666 10.7612 7.11955 11.795 6.66533C12.8292 6.21155 13.3463 5.66066 13.3463 5.01266C13.3463 4.36466 12.8292 3.81377 11.795 3.35999C10.7608 2.90622 9.50033 2.67955 8.01366 2.67999C6.52699 2.68044 5.2641 2.9071 4.22499 3.35999C3.18588 3.81288 2.66655 4.36399 2.66699 5.01333C2.66744 5.66266 3.18677 6.21333 4.22499 6.66533C5.26321 7.11733 6.52588 7.34422 8.01299 7.34599M8.00033 8.37199C8.54121 8.37199 9.09144 8.32888 9.65099 8.24266C10.2105 8.15688 10.7363 8.02977 11.2283 7.86133C11.7203 7.69288 12.1537 7.48422 12.5283 7.23533C12.903 6.98644 13.1757 6.69866 13.3463 6.37199V8.34599C13.1757 8.67266 12.903 8.96044 12.5283 9.20933C12.1541 9.45866 11.7208 9.66755 11.2283 9.83599C10.7363 10.0044 10.2105 10.1315 9.65099 10.2173C9.09144 10.3031 8.54121 10.346 8.00033 10.346C7.45944 10.346 6.90921 10.3031 6.34966 10.2173C5.7901 10.1315 5.26633 10.0044 4.77833 9.83599C4.29033 9.66755 3.85921 9.45866 3.48499 9.20933C3.11077 8.95999 2.8381 8.67244 2.66699 8.34666V6.37199C2.83766 6.69822 3.11033 6.98599 3.48499 7.23533C3.85921 7.48422 4.29033 7.6931 4.77833 7.86199C5.26633 8.02999 5.7901 8.1571 6.34966 8.24333C6.90921 8.32955 7.45944 8.37244 8.00033 8.37199ZM8.00033 11.372C8.54121 11.372 9.09144 11.3291 9.65099 11.2433C10.2101 11.1571 10.7359 11.0298 11.2283 10.8613C11.7208 10.6929 12.1541 10.4842 12.5283 10.2353C12.9025 9.98644 13.1752 9.69866 13.3463 9.37199V11.3333C13.1757 11.66 12.903 11.9478 12.5283 12.1967C12.1541 12.4455 11.7208 12.6544 11.2283 12.8233C10.7363 12.9918 10.2105 13.1189 9.65099 13.2047C9.09144 13.2904 8.54121 13.3333 8.00033 13.3333C7.45944 13.3333 6.90921 13.2904 6.34966 13.2047C5.7901 13.1189 5.26633 12.9918 4.77833 12.8233C4.29033 12.6549 3.85921 12.446 3.48499 12.1967C3.11077 11.9473 2.8381 11.6595 2.66699 11.3333V9.37199C2.8381 9.69822 3.11077 9.98599 3.48499 10.2353C3.85921 10.4847 4.29033 10.6935 4.77833 10.862C5.26633 11.0304 5.7901 11.1575 6.34966 11.2433C6.90921 11.3291 7.45944 11.372 8.00033 11.372Z"
            fill="#A3A3A3"
          />
        </svg>
      ),
      children: [],
    },
  ];

  const renderItems = (
    items: DatabaseItem[],
    level: number = 0,
    path: string = ""
  ): React.ReactNode => {
    const pl = level * 16;

    return items.map((item, index) => {
      const itemPath = `${path}-${index}`;
      const hasChildren = !!item.children?.length;

      return (
        <React.Fragment key={itemPath}>
          <ListItem
            onClick={() => hasChildren && handleClick(itemPath)}
            sx={{
              pl: `${pl}px`,
              py: 0.5,
              cursor: hasChildren ? "pointer" : "default",
            }}
          >
            <ListItemIcon sx={{ mr: 1, minWidth: "auto" }}>
              {item.icon}
            </ListItemIcon>
            <ListItemText
              primary={item.name}
              sx={{
                "& .MuiTypography-root": {
                  // fontSize: level > 1 ? "0.8125rem" : "0.875rem",

                  fontWeight: 400,
                  fontSize: "12px",

                },
              }}
            />
            {hasChildren &&
              (openItems[itemPath] ? ( // No more error here
                <ExpandLess fontSize="small" />
              ) : (
                <ExpandMore fontSize="small" />
              ))}
          </ListItem>

          {hasChildren && (
            <Collapse in={openItems[itemPath]} timeout="auto" unmountOnExit>
              {" "}
              {/* No more error here */}
              {renderItems(item.children!, level + 1, itemPath)}{" "}
              {/* Using non-null assertion since we checked hasChildren */}
            </Collapse>
          )}
        </React.Fragment>
      );
    });
  };

  return (
    <Box
      sx={{
        bgcolor: "#262626",
        p: 2,
        borderRadius: "16px",
        margin: isAiAssistent ? "1rem" : "1rem 0 1rem 1rem",
        height: "calc(100vh - 2rem)",
      }}
    >
      <ToggleButtonGroup
        color="primary"
        value={alignment}
        exclusive
        aria-label="Database type"
        sx={{
          borderRadius: "12px",
          backgroundColor: "#404040", // light gray background
          padding: "4px",
          mb: 1,
          border: "none",
        }}
      >
        <ToggleButton
          value="databases"
          sx={{
            borderRadius: "8px",
            textTransform: "none",
            px: 3,
            py: 1,
            "&.MuiToggleButton-root": {
              // Your styles here
              borderRadius: "8px",
              textTransform: "none",
              fontWeight: 500,
              fontSize: "14px",
              px: 3,
              py: 1,
              border: "none",
              "&.Mui-selected": {
                backgroundColor: "#262626",
                boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
                color: "#FFFFFF",
              },
            },

            fontWeight: 500,
            fontSize: "14px",

          }}
          onChange={(e) => handleChange(e, "databases")}
        >
          Databases
        </ToggleButton>
        <ToggleButton
          value="worksheets"
          sx={{
            borderRadius: "8px",
            textTransform: "none",
            fontWeight: 500,
            fontSize: "14px",
            px: 3,
            py: 1,
            "&.MuiToggleButton-root": {
              // Your styles here
              borderRadius: "8px",
              textTransform: "none",
              fontWeight: 500,
              fontSize: "14px",
              border: "none",
              px: 3,
              py: 1,
              "&.Mui-selected": {
                backgroundColor: "#262626",
                boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
                color: "#FFFFFF",
              },
            },
          }}
          onChange={(e) => handleChange(e, "worksheets")}
        >
          Worksheets
        </ToggleButton>
      </ToggleButtonGroup>

      <TextField
        variant="outlined"
        placeholder="Search Objects"
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">

              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M13.238 13.795L8.01966 8.57667C7.60299 8.93167 7.12383 9.20639 6.58216 9.40083C6.04049 9.59528 5.49605 9.6925 4.94883 9.6925C3.61438 9.6925 2.48494 9.23056 1.56049 8.30667C0.63605 7.38278 0.173828 6.25361 0.173828 4.91917C0.173828 3.58472 0.635495 2.455 1.55883 1.53C2.48216 0.604999 3.61105 0.141944 4.9455 0.140833C6.27994 0.139722 7.40994 0.601944 8.33549 1.5275C9.26105 2.45306 9.72383 3.58278 9.72383 4.91667C9.72383 5.49555 9.62133 6.05583 9.41633 6.5975C9.21133 7.13917 8.94188 7.6025 8.608 7.9875L13.8263 13.205L13.238 13.795ZM4.94966 8.85833C6.05522 8.85833 6.98855 8.47778 7.74966 7.71667C8.51077 6.95555 8.89133 6.02194 8.89133 4.91583C8.89133 3.80972 8.51077 2.87639 7.74966 2.11583C6.98855 1.35528 6.05522 0.974722 4.94966 0.974166C3.84411 0.973611 2.91049 1.35417 2.14883 2.11583C1.38716 2.8775 1.00661 3.81083 1.00716 4.91583C1.00772 6.02083 1.38827 6.95417 2.14883 7.71583C2.90938 8.4775 3.84272 8.85806 4.94883 8.8575" fill="#A3A3A3" />
              </svg>

            </InputAdornment>
          ),
        }}
        sx={{
          "& .MuiOutlinedInput-root": {
            borderRadius: "8px",
            width: "100%", // adjust as needed
            "& fieldset": {
              borderColor: "#e0e0e0", // light gray border
              border: "none",
            },
            "&:hover fieldset": {
              borderColor: "#bdbdbd", // slightly darker on hover
            },
          },
          "& .MuiInputBase-input": {
            padding: "12px 14px 12px 0",
          },

          "& .MuiOutlinedInput-input": {
            // Input text styles
            padding: "12px 14px 12px 0",

            fontWeight: 400,
            fontSize: "10px"


          },
        }}
      />

      {alignment === "databases" && <List dense sx={{ py: 0, px: 1 }}>
        {renderItems(databases)}
      </List>}

      {alignment === "worksheets" && <DatabaseBrowser />}

    </Box>
  );
};

export default DatabaseSidebar;

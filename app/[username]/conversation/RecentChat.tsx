import React, { useState } from "react";
import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Typography,
  Divider,
  TextField,
  InputAdornment,
  IconButton,
  Paper,
  Button,
  Stack,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";

interface RecentChatProps {
  chats: string[];
  onChatSelect: (chat: string) => void;
  onNewChat: () => void;
}

const RecentChat: React.FC<RecentChatProps> = ({
  chats,
  onChatSelect,
  onNewChat,
}) => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredChats = chats.filter((chat) =>
    chat.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Paper
      elevation={2}
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        p: 2,
        borderRadius: 3,
        bgcolor: "#fff",
      }}
    >
      {/* Header */}
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        spacing={1}
        sx={{ mb: 1 }}
      >
        <Typography variant="h6" fontWeight={600}>
          Recent Chats
        </Typography>
        <ChatBubbleOutlineIcon color="primary" fontSize="small" />
      </Stack>

      {/* Search */}
      <TextField
        fullWidth
        variant="outlined"
        size="small"
        placeholder="Search chats..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        sx={{
          mb: 2,
          "& .MuiOutlinedInput-root": {
            borderRadius: 2,
          },
        }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon fontSize="small" />
            </InputAdornment>
          ),
          endAdornment: searchTerm && (
            <InputAdornment position="end">
              <IconButton size="small" onClick={() => setSearchTerm("")}>
                <ClearIcon fontSize="small" />
              </IconButton>
            </InputAdornment>
          ),
        }}
      />

      <Divider sx={{ mb: 2 }} />

      {/* Chat List */}
      <Box sx={{ flexGrow: 1, overflowY: "auto" }}>
        <List dense disablePadding>
          {filteredChats.length > 0 ? (
            filteredChats.map((chat, index) => (
              <ListItem key={index} disablePadding>
                <ListItemButton
                  onClick={() => onChatSelect(chat)}
                  sx={{
                    px: 1.5,
                    py: 1,
                    borderRadius: 2,
                    "&:hover": {
                      backgroundColor: "#f0f4f8",
                    },
                  }}
                >
                  <ListItemText
                    primary={chat}
                    primaryTypographyProps={{
                      sx: {
                        fontSize: "0.875rem",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      },
                    }}
                  />
                </ListItemButton>
              </ListItem>
            ))
          ) : (
            <Typography
              variant="body2"
              sx={{
                color: "text.secondary",
                textAlign: "center",
                pt: 3,
              }}
            >
              No chats found
            </Typography>
          )}
        </List>
      </Box>

      {/* New Chat Button */}
      <Box sx={{ pt: 2 }}>
        <Button
          fullWidth
          variant="contained"
          onClick={onNewChat}
          sx={{
            textTransform: "none",
            borderRadius: 2,
            fontWeight: 500,
            py: 1,
          }}
        >
          + New Chat
        </Button>
      </Box>
    </Paper>
  );
};

export default RecentChat;

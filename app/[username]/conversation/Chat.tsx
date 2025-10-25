// components/Chat.tsx
import React, { useState, useRef, useEffect } from "react";
import {
  Box,
  TextField,
  Button,
  List,
  ListItem,
  Paper,
  Typography,
  Avatar,
  IconButton,
  Tooltip,
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import PersonIcon from "@mui/icons-material/Person";
import SmartToyIcon from "@mui/icons-material/SmartToy";

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

interface ChatProps {
  initialMessage?: string;
  onNewChat?: () => void;
}

const Chat: React.FC<ChatProps> = ({
  initialMessage,
  onNewChat = () => {},
}) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [typingMessage, setTypingMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialMessage) {
      handleSend(initialMessage);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialMessage]);

  useEffect(() => {
    scrollToBottom();
  }, [messages, typingMessage]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const generateId = () => Math.random().toString(36).substring(2, 11);

  const handleSend = async (text?: string) => {
    const messageText = text || input;
    if (!messageText.trim()) return;

    const userMessage: Message = {
      id: generateId(),
      text: messageText,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    if (!text) setInput("");
    setIsLoading(true);
    setTypingMessage("");

    try {
      await new Promise((resolve) => setTimeout(resolve, 800));
      const response = getBotResponse(messageText);

      let current = "";
      for (let i = 0; i <= response.length; i++) {
        await new Promise((r) => setTimeout(r, 20)); // Typing speed
        current = response.slice(0, i);
        setTypingMessage(current);
      }

      const botMessage: Message = {
        id: generateId(),
        text: response,
        isUser: false,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMessage]);
      setTypingMessage("");
    } catch (error) {
      const errorMessage: Message = {
        id: generateId(),
        text: "Sorry, there was an error processing your request.",
        isUser: false,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const getBotResponse = (userInput: string) => {
    const input = userInput.toLowerCase();
    if (input.includes("schema"))
      return "The schema contains 15 tables with relationships between them.";
    if (input.includes("catalog"))
      return "The catalog shows all available tables in the database.";
    if (input.includes("column") || input.includes("table"))
      return "You can find columns and tables using the database explorer.";
    if (input.includes("rows"))
      return "Showing top 1000 rows from the selected table.";
    return `I received your message: "${userInput}". This is a simulated response.`;
  };

  const formatTime = (date: Date) =>
    date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        maxWidth: "900px",
        mx: "auto",
        px: 2,
        py: 3,
        gap: 2,
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography variant="h6" fontWeight="bold">
          Chat Assistant
        </Typography>
        <Button
          variant="outlined"
          onClick={onNewChat}
          sx={{ textTransform: "none" }}
        >
          New Chat
        </Button>
      </Box>

      {/* Chat Area */}
      <Paper
        elevation={2}
        sx={{
          flexGrow: 1,
          overflow: "auto",
          p: 2,
          backgroundColor: "background.default",
          borderRadius: 2,
        }}
      >
        {messages.length === 0 ? (
          <Box
            sx={{
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              textAlign: "center",
              color: "text.secondary",
            }}
          >
            <SmartToyIcon sx={{ fontSize: 60, mb: 2 }} />
            <Typography variant="h6">How can I help you today?</Typography>
            <Typography variant="body1" sx={{ mt: 1 }}>
              Ask me about your data, schema, or anything else.
            </Typography>
          </Box>
        ) : (
          <List sx={{ width: "100%" }}>
            {messages.map((message) => (
              <ListItem
                key={message.id}
                sx={{
                  justifyContent: message.isUser ? "flex-end" : "flex-start",
                  alignItems: "flex-start",
                  py: 1.5,
                }}
              >
                {!message.isUser && (
                  <Avatar
                    sx={{
                      bgcolor: "primary.main",
                      mr: 1.5,
                      width: 32,
                      height: 32,
                    }}
                  >
                    <SmartToyIcon fontSize="small" />
                  </Avatar>
                )}
                <Box
                  sx={{
                    maxWidth: "80%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: message.isUser ? "flex-end" : "flex-start",
                  }}
                >
                  <Paper
                    elevation={1}
                    sx={{
                      p: 1.5,
                      bgcolor: message.isUser
                        ? "primary.main"
                        : "grey.100",
                      color: message.isUser
                        ? "primary.contrastText"
                        : "text.primary",
                      borderRadius: message.isUser
                        ? "18px 18px 4px 18px"
                        : "18px 18px 18px 4px",
                      transition: "all 0.3s ease",
                      boxShadow: 1,
                    }}
                  >
                    <Typography variant="body1">{message.text}</Typography>
                  </Paper>
                  <Typography
                    variant="caption"
                    sx={{
                      mt: 0.5,
                      color: "text.secondary",
                      fontSize: "0.75rem",
                    }}
                  >
                    {formatTime(message.timestamp)}
                  </Typography>
                </Box>
                {message.isUser && (
                  <Avatar
                    sx={{
                      bgcolor: "grey.400",
                      ml: 1.5,
                      width: 32,
                      height: 32,
                    }}
                  >
                    <PersonIcon fontSize="small" />
                  </Avatar>
                )}
              </ListItem>
            ))}

            {/* Typing animation message */}
            {typingMessage && (
              <ListItem sx={{ justifyContent: "flex-start", py: 1.5 }}>
                <Avatar
                  sx={{
                    bgcolor: "primary.main",
                    mr: 1.5,
                    width: 32,
                    height: 32,
                  }}
                >
                  <SmartToyIcon fontSize="small" />
                </Avatar>
                <Box>
                  <Paper
                    elevation={1}
                    sx={{
                      p: 1.5,
                      bgcolor: "grey.100",
                      borderRadius: "18px 18px 18px 4px",
                      boxShadow: 1,
                    }}
                  >
                    <Typography variant="body1">{typingMessage}</Typography>
                  </Paper>
                </Box>
              </ListItem>
            )}

            <div ref={messagesEndRef} />
          </List>
        )}
      </Paper>

      {/* Input */}
      <Box
        sx={{
          display: "flex",
          gap: 1,
          alignItems: "center",
          pt: 1,
        }}
      >
        <TextField
          fullWidth
          variant="outlined"
          size="medium"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && !isLoading && handleSend()}
          placeholder="Type your message..."
          disabled={isLoading}
          multiline
          maxRows={4}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "24px",
              px: 2,
            },
            backgroundColor: "#fff",
            boxShadow: 1,
          }}
        />
        <Tooltip title="Send message">
          <span>
            <IconButton
              color="primary"
              onClick={() => handleSend()}
              disabled={!input.trim() || isLoading}
              sx={{
                width: 48,
                height: 48,
                bgcolor: "primary.main",
                color: "primary.contrastText",
                "&:hover": {
                  bgcolor: "primary.dark",
                  transform: "scale(1.05)",
                },
                "&:active": {
                  transform: "scale(0.95)",
                },
                "&:disabled": {
                  bgcolor: "action.disabledBackground",
                },
              }}
            >
              <SendIcon />
            </IconButton>
          </span>
        </Tooltip>
      </Box>
    </Box>
  );
};

export default Chat;

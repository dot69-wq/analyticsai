"use client";
// pages/index.tsx
import React, { useState } from "react";
import { Container, Grid, styled } from "@mui/material";
import RecentChat from "./RecentChat";
import Chat from "./Chat";

const StyledContainer = styled(Container)(({ theme }) => ({
  height: "calc(100vh - 6rem)",
  paddingTop: theme.spacing(4),
  paddingBottom: theme.spacing(4),
}));

const Home: React.FC = () => {
  const [selectedChat, setSelectedChat] = useState<string | null>(null);
  const [chatHistory, setChatHistory] = useState<string[]>([
    "List issues in the schema",
    "Display Catalog of table",
    "Find any column or table",
    "Show top 1000 rows",
    "Ask any other about the data",
  ]);

  const handleNewChat = () => {
    setSelectedChat(null);
  };

  const handleChatSelect = (chat: string) => {
    setSelectedChat(chat);
  };

  const handleAddToHistory = (chat: string) => {
    if (!chatHistory.includes(chat)) {
      setChatHistory((prev) => [chat, ...prev.slice(0, 9)]);
    }
  };

  console.log(`..`, handleAddToHistory);

  return (
    <StyledContainer maxWidth="xl">
      <Grid container spacing={3} sx={{ height: "100%" }}>
        <Grid item xs={12} md={8} lg={9} sx={{ height: "100%" }}>
          <Chat
            initialMessage={selectedChat || undefined}
            onNewChat={handleNewChat}
          />
        </Grid>
        <Grid item xs={12} md={4} lg={3} sx={{ height: "100%" }}>
          <RecentChat
            chats={chatHistory}
            onChatSelect={handleChatSelect}
            onNewChat={handleNewChat}
          />
        </Grid>
      </Grid>
    </StyledContainer>
  );
};

export default Home;

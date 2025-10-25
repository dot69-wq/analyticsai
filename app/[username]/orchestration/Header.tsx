import React from 'react';
import { Box, Typography, List, ListItem, ListItemText, Paper } from '@mui/material';

const TutorialList: React.FC = () => {
  return (
    <Box sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}>
      <Paper elevation={3} sx={{ padding: 2 }}>
        <Typography variant="h6" gutterBottom>
          Tutorials
        </Typography>
        <List>
          <ListItem>
            <ListItemText primary="Tutorial 1: Sample queries on ..." />
          </ListItem>
          <ListItem>
            <ListItemText primary="Tutorial 2: Sample queries on ..." />
          </ListItem>
          <ListItem>
            <ListItemText primary="Employees" />
          </ListItem>
        </List>
      </Paper>
    </Box>
  );
};

export default TutorialList;
// src/components/MainContent.jsx
import React from 'react';
import { Box, AppBar, Toolbar, Typography } from '@mui/material';
import Welcome from './Welcome'; // נייבא את רכיב הפתיחה

function MainContent({ activeSite }) {
  return (
    <Box component="main" sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <AppBar position="static" color="inherit" elevation={0} sx={{ borderBottom: '1px solid #e0e0e0' }}>
        <Toolbar>
          <Typography variant="h6" noWrap component="div">
            {activeSite ? activeSite.name : 'מציג הערוצים'}
          </Typography>
        </Toolbar>
      </AppBar>
      
      <Box sx={{ flexGrow: 1, width: '100%', height: 'calc(100% - 64px)' }}>
        {activeSite ? (
          <iframe
            src={activeSite.url}
            title={activeSite.name}
            style={{ width: '100%', height: '100%', border: 'none' }}
          />
        ) : (
          <Welcome />
        )}
      </Box>
    </Box>
  );
}

export default MainContent;
// src/components/Welcome.jsx
import React from 'react';
import { Box, Typography, Paper } from '@mui/material';
import WebAssetIcon from '@mui/icons-material/WebAsset';

function Welcome() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100%',
        backgroundColor: '#f5f5f5',
        padding: 4,
      }}
    >
      <Paper elevation={3} sx={{ padding: 4, textAlign: 'center', borderRadius: 2 }}>
        <WebAssetIcon sx={{ fontSize: 60, color: 'primary.main' }} />
        <Typography variant="h5" component="h1" gutterBottom>
          ברוכים הבאים למציג הערוצים
        </Typography>
        <Typography variant="body1" color="text.secondary">
          אנא בחר אתר מהתפריט בצד ימין כדי להתחיל.
        </Typography>
      </Paper>
    </Box>
  );
}

export default Welcome;
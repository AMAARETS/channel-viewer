// src/App.jsx
import React, { useState } from 'react';
import { Box } from '@mui/material';
import SiteList from './components/SiteList';
import MainContent from './components/MainContent';

function App() {
  const [activeSite, setActiveSite] = useState(null);

  const handleSiteSelect = (site) => {
    setActiveSite(site);
  };

  return (
    <Box sx={{ display: 'flex', height: '100vh', width: '100vw' }}>
      {/* כאן אפשר להוסיף בעתיד את ה-Side Rail הצר */}
      
      <SiteList onSiteSelect={handleSiteSelect} activeSiteId={activeSite?.id} />
      
      <MainContent activeSite={activeSite} />
    </Box>
  );
}

export default App;
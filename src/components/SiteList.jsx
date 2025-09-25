// src/components/SiteList.jsx
import React, { useState } from 'react';
import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Typography,
  TextField,
  InputAdornment,
  Button,
  ListItemAvatar,
  Avatar,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import EditIcon from '@mui/icons-material/Edit';
import sitesData from '../sites.json';

// פונקציה לקבלת צבע רקע אקראי ויציב לאווטאר
const stringToColor = (string) => {
  let hash = 0;
  for (let i = 0; i < string.length; i += 1) {
    hash = string.charCodeAt(i) + ((hash << 5) - hash);
  }
  let color = '#';
  for (let i = 0; i < 3; i += 1) {
    const value = (hash >> (i * 8)) & 0xff;
    color += `00${value.toString(16)}`.slice(-2);
  }
  return color;
};

function SiteList({ onSiteSelect, activeSiteId }) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSites = sitesData.filter((site) =>
    site.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Box sx={{ width: 300, borderRight: '1px solid #e0e0e0', display: 'flex', flexDirection: 'column', bgcolor: 'background.paper' }}>
      <Box sx={{ p: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Typography variant="h6">ערוצים</Typography>
        <Button variant="contained" startIcon={<EditIcon />} sx={{ borderRadius: '24px' }}>
          חדש
        </Button>
      </Box>
      <Box sx={{ px: 2, mb: 1 }}>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="חיפוש אתרים..."
          onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />
      </Box>
      <List sx={{ overflowY: 'auto', flexGrow: 1 }}>
        {filteredSites.map((site) => (
          <ListItem key={site.id} disablePadding>
            <ListItemButton
              selected={site.id === activeSiteId}
              onClick={() => onSiteSelect(site)}
            >
              <ListItemAvatar>
                <Avatar sx={{ bgcolor: stringToColor(site.name) }}>
                  {site.avatarLetter}
                </Avatar>
              </ListItemAvatar>
              <ListItemText primary={site.name} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );
}

export default SiteList;
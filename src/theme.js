// src/theme.js
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#0B57D0', // כחול של גוגל
    },
    background: {
      default: '#f6f8fc', // רקע כללי
      paper: '#ffffff',   // רקע של כרטיסים וסרגלי צד
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
  shape: {
    borderRadius: 16, // פינות מעוגלות יותר, כמו ב-Material You
  },
  components: {
    // התאמה אישית של כפתורים ברשימה
    MuiListItemButton: {
      styleOverrides: {
        root: {
          borderRadius: 24, // כפתורים מעוגלים בצורת "גלולה"
          margin: '4px 8px',
          '&.Mui-selected': {
            backgroundColor: '#c2e7ff', // צבע רקע לפריט נבחר
            color: '#001d35',
            '&:hover': {
              backgroundColor: '#a2d6f9',
            },
          },
        },
      },
    },
    // התאמה אישית לשדה החיפוש
    MuiOutlinedInput: {
        styleOverrides: {
            root: {
                borderRadius: 24, // שדה חיפוש מעוגל
            }
        }
    }
  },
});

export default theme;
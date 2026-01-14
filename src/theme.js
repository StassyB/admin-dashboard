import { createTheme } from '@mui/material/styles';
import '@fontsource/poppins/400.css';
import '@fontsource/poppins/600.css';
import '@fontsource/poppins/700.css';

export const getTheme = (mode) =>
  createTheme({
    palette: {
      mode,
      primary: { main: '#4b4b6b' },
      secondary: { main: '#ff9800' },
      background: {
        default: mode === 'light' ? '#f8f9fa' : '#121212',
        paper: mode === 'light' ? '#fff' : '#1e1e2e',
      },
      text: {
        primary: mode === 'light' ? '#333' : '#fff',
        secondary: mode === 'light' ? '#555' : '#ccc',
      },
    },
    typography: {
      fontFamily: 'Poppins, Roboto, Arial',
      h4: { fontWeight: 700 },
      h5: { fontWeight: 600 },
      h6: { fontWeight: 600 },
      body1: { fontWeight: 400 },
      body2: { fontWeight: 400 },
    },
    components: {
      MuiPaper: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            boxShadow: '0px 2px 10px rgba(0,0,0,0.05)',
          },
        },
      },
    },
  });

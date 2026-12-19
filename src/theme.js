'use client';

import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark',
    background: {
      default: '#050b14',
      paper: '#0a1628',
    },
    primary: {
      main: '#00e5ff',
      contrastText: '#001014',
    },
    secondary: {
      main: '#00bcd4',
    },
    text: {
      primary: '#e6faff',
      secondary: '#8ab6c7',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
  components: {
    MuiButtonBase: {
      defaultProps: { disableRipple: false },
    },
  },
});

export default theme;

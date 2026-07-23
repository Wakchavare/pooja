import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#20566b',
      dark: '#163d4c',
      light: '#5f8797'
    },
    secondary: {
      main: '#a67649'
    },
    success: {
      main: '#4e7d52'
    },
    warning: {
      main: '#b9802f'
    },
    error: {
      main: '#a94747'
    },
    background: {
      default: '#f5f7f8',
      paper: '#ffffff'
    }
  },
  typography: {
    fontFamily: [
      'Inter',
      'Avenir Next',
      'Segoe UI',
      'Arial',
      'sans-serif'
    ].join(','),
    h4: {
      fontWeight: 700,
      letterSpacing: 0
    },
    h5: {
      fontWeight: 700,
      letterSpacing: 0
    },
    h6: {
      fontWeight: 700,
      letterSpacing: 0
    },
    button: {
      textTransform: 'none',
      fontWeight: 700
    }
  },
  shape: {
    borderRadius: 8
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 8
        }
      }
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 6
        }
      }
    }
  }
});

export default theme;

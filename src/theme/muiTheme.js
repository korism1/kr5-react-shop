import { createTheme } from '@mui/material/styles';

const controlPadding = '6px 12px';
const borderRadius = 6;

export default createTheme({
  palette: {
    primary: { main: '#0d6efd', dark: '#0b5ed7' },
    secondary: { main: '#6c757d' },
    error: { main: '#dc3545' },
    success: { main: '#198754' },
    text: { primary: '#212529', secondary: '#495057' },
    background: { default: '#f8f9fa', paper: '#fff' },
    divider: '#dee2e6',
  },
  shape: { borderRadius },
  typography: {
    fontFamily: 'var(--bs-font-sans-serif)',
    button: { fontSize: '1rem', lineHeight: 1.5, textTransform: 'none', fontWeight: 400 },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { minWidth: 0, borderRadius },
        sizeSmall: { padding: '4px 8px', fontSize: '0.875rem' },
        sizeMedium: { padding: controlPadding },
        sizeLarge: { padding: '8px 16px', fontSize: '1.25rem', borderRadius: 8 },
      },
    },
    MuiCard: { defaultProps: { variant: 'outlined' } },
    MuiTextField: { defaultProps: { size: 'small' } },
    MuiAlert: {
      styleOverrides: {
        root: { border: '1px solid transparent' },
        standardInfo: {
          color: 'var(--bs-info-text-emphasis)',
          backgroundColor: 'var(--bs-info-bg-subtle)',
          borderColor: 'var(--bs-info-border-subtle)',
        },
        standardSuccess: {
          color: 'var(--bs-success-text-emphasis)',
          backgroundColor: 'var(--bs-success-bg-subtle)',
          borderColor: 'var(--bs-success-border-subtle)',
        },
        standardWarning: {
          color: 'var(--bs-warning-text-emphasis)',
          backgroundColor: 'var(--bs-warning-bg-subtle)',
          borderColor: 'var(--bs-warning-border-subtle)',
        },
        standardError: {
          color: 'var(--bs-danger-text-emphasis)',
          backgroundColor: 'var(--bs-danger-bg-subtle)',
          borderColor: 'var(--bs-danger-border-subtle)',
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: '#fff',
          '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#adb5bd' },
          '&.Mui-focused:not(.Mui-error)': { boxShadow: '0 0 0 0.25rem rgba(13, 110, 253, 0.25)' },
          '&.Mui-focused:not(.Mui-error) .MuiOutlinedInput-notchedOutline': {
            borderColor: '#86b7fe',
            borderWidth: 1,
          },
        },
        inputSizeSmall: { padding: controlPadding },
        notchedOutline: { borderColor: '#dee2e6' },
      },
    },
  },
});

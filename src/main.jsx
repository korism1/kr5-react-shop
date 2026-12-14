import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { CssBaseline, ThemeProvider } from '@mui/material';
import 'bootstrap/dist/css/bootstrap.min.css';
import App from './App.jsx';
import { ShopProvider } from './state/ShopContext.jsx';
import muiTheme from './theme/muiTheme.js';
import './styles.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider theme={muiTheme}>
      <CssBaseline />
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <ShopProvider>
          <App />
        </ShopProvider>
      </BrowserRouter>
    </ThemeProvider>
  </StrictMode>,
);

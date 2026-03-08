import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { MantineProvider } from '@mantine/core';
import { AllCommunityModule } from 'ag-grid-community';
import { AgGridProvider } from 'ag-grid-react';
import '@mantine/core/styles.css';
import './index.css'
import App from './App.tsx'

const modules = [AllCommunityModule];

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <MantineProvider>
        <AgGridProvider modules={modules}>
          <App />
        </AgGridProvider>
      </MantineProvider>
    </BrowserRouter>
  </React.StrictMode>,
)

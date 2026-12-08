import { CssBaseline } from '@mui/material';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Router } from 'wouter';

import { apiSuffix, baseUrl } from './api/client';
import AppRoutes from './AppRoutes';
import { useLocationWithWarningPrompt } from './edition/hooks';
import SimpleSnackbar from './general/Snackbar';
import SocketClientProvider from './SocketClientProvider';

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <SocketClientProvider baseUrl={baseUrl} apiSuffix={apiSuffix}>
        <Router
          base={import.meta.env.VITE_ROUTER_BASE_DIR}
          hook={useLocationWithWarningPrompt}
        >
          <SimpleSnackbar />
          <CssBaseline />
          <AppRoutes />
        </Router>
      </SocketClientProvider>
    </QueryClientProvider>
  );
}

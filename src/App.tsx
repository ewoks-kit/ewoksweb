import { CssBaseline } from '@mui/material';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Redirect, Route, Router, Switch } from 'wouter';

import { apiSuffix, baseUrl } from './api/client';
import { authEnabled } from './config';
import { useLocationWithWarningPrompt } from './edition/hooks';
import EditRoute from './EditRoute';
import SimpleSnackbar from './general/Snackbar';
import LoginRoute from './LoginRoute';
import MonitorRoute from './MonitorRoute';
import NavBar from './navbar/NavBar';
import PrivateRoute from './PrivateRoute';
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
          <NavBar />
          <Switch>
            {authEnabled && (
              <Route path="/login">
                <LoginRoute />
              </Route>
            )}
            <PrivateRoute path="/edit">
              <EditRoute />
            </PrivateRoute>
            <PrivateRoute path="/monitor">
              <MonitorRoute />
            </PrivateRoute>
            <Route>
              <Redirect to="/edit" replace />
            </Route>
          </Switch>
        </Router>
      </SocketClientProvider>
    </QueryClientProvider>
  );
}

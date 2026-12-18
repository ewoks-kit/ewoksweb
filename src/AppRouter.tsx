import { CssBaseline } from '@mui/material';
import { Redirect, Route, Router, Switch } from 'wouter';

import { useAuthEnabled } from './AuthStatusProvider';
import { useLocationWithWarningPrompt } from './edition/hooks';
import EditRoute from './EditRoute';
import SimpleSnackbar from './general/Snackbar';
import LoginRoute from './LoginRoute';
import MonitorRoute from './MonitorRoute';
import NavBar from './navbar/NavBar';
import PrivateRoute from './PrivateRoute';

export default function AppRouter() {
  const authEnabled = useAuthEnabled();

  return (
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
  );
}

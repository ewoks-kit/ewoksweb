import { Redirect, Route, Switch } from 'wouter';

import { authEnabled } from './config';
import EditRoute from './EditRoute';
import LoginRoute from './LoginRoute';
import MonitorRoute from './MonitorRoute';
import NavBar from './navbar/NavBar';
import PrivateRoute from './PrivateRoute';
import useAuthStore from './store/useAuthStore';

export default function AppRoutes() {
  const token = useAuthStore((store) => store.token);

  // Hide the navbar for unauthenticated users
  const displayNavBar = !(authEnabled && !token);

  return (
    <>
      {displayNavBar && <NavBar />}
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
    </>
  );
}

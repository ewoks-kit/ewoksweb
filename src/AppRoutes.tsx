import { Redirect, Route, Switch, useLocation } from 'wouter';

import { isSignedIn } from './config';
import EditRoute from './EditRoute';
import LoginRoute from './LoginRoute';
import MonitorRoute from './MonitorRoute';
import NavBar from './navbar/NavBar';
import useAuthStore from './store/useAuthStore';

export default function AppRoutes() {
  const token = useAuthStore((st) => st.token);
  const signedIn = isSignedIn(token);
  const [location] = useLocation();

  if (!signedIn && location !== '/login') {
    const next = encodeURIComponent(location);
    return <Redirect to={`/login?next=${next}`} replace />;
  }

  return (
    <>
      {signedIn && <NavBar />}
      <Switch>
        <Route path="/login">
          <LoginRoute />
        </Route>
        <Route path="/edit">
          <EditRoute />
        </Route>
        <Route path="/monitor">
          <MonitorRoute />
        </Route>
        <Route>
          <Redirect to="/edit" replace />
        </Route>
      </Switch>
    </>
  );
}

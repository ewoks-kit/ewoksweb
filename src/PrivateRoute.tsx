import { type PropsWithChildren } from 'react';
import { Redirect, Route, useLocation } from 'wouter';

import { authEnabled } from './config';
import useAuthStore from './store/useAuthStore';

interface Props extends PropsWithChildren {
  path: string;
}

function PrivateRoute(props: Props) {
  const { path, children } = props;

  const token = useAuthStore((st) => st.token);
  const [location] = useLocation();

  const needsLogin = authEnabled && !token;

  if (needsLogin) {
    const next = encodeURIComponent(location);
    return <Redirect to={`/login?next=${next}`} replace />;
  }
  return <Route path={path}>{children}</Route>;
}

export default PrivateRoute;

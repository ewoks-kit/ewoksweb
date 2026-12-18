import { type PropsWithChildren } from 'react';
import { Redirect, Route, useLocation, useSearch } from 'wouter';

import { useAuthEnabled } from './AuthStatusProvider';
import useAuthStore from './store/useAuthStore';
import { type LoginState } from './types';

interface Props extends PropsWithChildren {
  path: string;
}

function PrivateRoute(props: Props) {
  const { path, children } = props;

  const authEnabled = useAuthEnabled();
  const token = useAuthStore((st) => st.token);
  const [location] = useLocation();
  const search = useSearch();

  const needsLogin = authEnabled && !token;

  if (needsLogin) {
    const state: LoginState = {
      next: search ? `${location}?${search}` : location,
    };
    return <Redirect to="/login" state={state} replace />;
  }
  return <Route path={path}>{children}</Route>;
}

export default PrivateRoute;

import { createContext, type ReactElement, useContext } from 'react';

import { useStatus } from './api/auth';

const AuthEnabledContext = createContext<boolean | undefined>(undefined);
AuthEnabledContext.displayName = 'AuthEnabledContext';

export function useAuthEnabled(): boolean {
  const authEnabled = useContext(AuthEnabledContext);

  if (authEnabled === undefined) {
    throw new Error('useAuthEnabled must be used inside AuthStatusProvider');
  }

  return authEnabled;
}

function AuthStatusProvider(props: { children: ReactElement }) {
  const { children } = props;
  const { auth_enabled: authEnabled } = useStatus();

  return (
    <AuthEnabledContext value={authEnabled}>{children}</AuthEnabledContext>
  );
}

export default AuthStatusProvider;

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { apiSuffix, baseUrl } from './api/client';
import AppRouter from './AppRouter';
import AuthStatusProvider from './AuthStatusProvider';
import ErrorFallback from './general/ErrorFallback';
import SocketClientProvider from './SocketClientProvider';
import SuspenseBoundary from './suspense/SuspenseBoundary';

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <SuspenseBoundary FallbackComponent={ErrorFallback}>
        <AuthStatusProvider>
          <SocketClientProvider baseUrl={baseUrl} apiSuffix={apiSuffix}>
            <AppRouter />
          </SocketClientProvider>
        </AuthStatusProvider>
      </SuspenseBoundary>
    </QueryClientProvider>
  );
}

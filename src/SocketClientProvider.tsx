import { useQueryClient } from '@tanstack/react-query';
import {
  createContext,
  type PropsWithChildren,
  useContext,
  useEffect,
  useMemo,
} from 'react';
import { io, type Socket } from 'socket.io-client';

import { type EwoksJob, QueryKey } from './api/models';
import { authEnabled, isSignedIn } from './config';
import { type EwoksEvent } from './ewoksTypes';
import useAuthStore from './store/useAuthStore';

export const SocketClientContext = createContext({} as Socket);
SocketClientContext.displayName = 'SocketClientContext';

export function useSocketClientContext() {
  return useContext(SocketClientContext);
}

interface Props {
  baseUrl: string;
  apiSuffix: string;
}

function SocketClientProvider(props: PropsWithChildren<Props>) {
  const { children, baseUrl, apiSuffix } = props;
  const token = useAuthStore((store) => store.token);

  // One socket per token, so a new login reconnects with the new credentials
  const socket = useMemo(
    () =>
      io(baseUrl, {
        path: `${apiSuffix}/socket.io`,
        auth: authEnabled ? { token } : undefined,
        autoConnect: false,
      }),
    [baseUrl, apiSuffix, token],
  );
  const queryClient = useQueryClient();

  useEffect(() => {
    if (isSignedIn(token)) {
      socket.connect();
    }

    socket.on('Executing', (e: EwoksEvent) => {
      queryClient.setQueryData<Map<string, EwoksJob>>(
        [QueryKey.Jobs],
        (oldJobs = new Map<string, EwoksJob>()) => {
          const job = oldJobs.get(e.job_id) || [];
          return new Map(oldJobs).set(e.job_id, [...job, e]);
        },
      );
    });

    return () => {
      socket.off('Executing');
      socket.close();
    };
  }, [socket, token, queryClient]);

  return <SocketClientContext value={socket}>{children}</SocketClientContext>;
}

export default SocketClientProvider;

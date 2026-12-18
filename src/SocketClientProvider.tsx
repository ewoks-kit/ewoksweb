import { useQueryClient } from '@tanstack/react-query';
import {
  createContext,
  type PropsWithChildren,
  useContext,
  useEffect,
  useState,
} from 'react';
import { io, type Socket } from 'socket.io-client';

import { type EwoksJob, QueryKey } from './api/models';
import { useAuthEnabled } from './AuthStatusProvider';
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
  const authEnabled = useAuthEnabled();
  const token = useAuthStore((store) => store.token);

  const [socket, setSocket] = useState<Socket>();

  const queryClient = useQueryClient();

  useEffect(() => {
    const initSocket = io(baseUrl, {
      path: `${apiSuffix}/socket.io`,
      auth: authEnabled ? { token } : undefined,
    });

    initSocket.on('Executing', (e: EwoksEvent) => {
      queryClient.setQueryData<Map<string, EwoksJob>>(
        [QueryKey.Jobs],
        (oldJobs = new Map<string, EwoksJob>()) => {
          const job = oldJobs.get(e.job_id) || [];
          return new Map(oldJobs).set(e.job_id, [...job, e]);
        },
      );
    });

    setSocket(initSocket);

    return () => {
      initSocket.off('Executing');
      initSocket.close();
    };
  }, [apiSuffix, baseUrl, authEnabled, token, queryClient]);

  if (!socket) {
    return null;
  }

  return <SocketClientContext value={socket}>{children}</SocketClientContext>;
}

export default SocketClientProvider;

import { useQueryClient } from '@tanstack/react-query';
import {
  type PropsWithChildren,
  useEffect,
  createContext,
  useContext,
} from 'react';
import { type Socket, io } from 'socket.io-client';

import { type EwoksJob, QueryKey } from './api/models';
import { type EwoksEvent } from './ewoksTypes';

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
  const socket = io(baseUrl, { path: `${apiSuffix}/socket.io` });
  const queryClient = useQueryClient();

  useEffect(() => {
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
  }, [socket, queryClient]);

  return <SocketClientContext value={socket}>{children}</SocketClientContext>;
}

export default SocketClientProvider;

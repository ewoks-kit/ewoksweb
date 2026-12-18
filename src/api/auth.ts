import { useSuspenseQuery } from '@tanstack/react-query';
import axios, { HttpStatusCode, isAxiosError } from 'axios';

import { type LoginResponse, QueryKey, type StatusResponse } from './models';

export const baseUrl = import.meta.env.VITE_SERVER_URL as string;

export const client = axios.create({
  baseURL: `${baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl}/api`,
});

async function fetchStatus(): Promise<StatusResponse> {
  const { data } = await client.get<StatusResponse>('/status');
  return data;
}

export function useStatus(): StatusResponse {
  const { data } = useSuspenseQuery({
    queryKey: [QueryKey.Status],
    queryFn: fetchStatus,
    staleTime: Infinity,
  });

  return data;
}

export async function login(
  username: string,
  password: string,
): Promise<string> {
  try {
    const { data } = await client.post<LoginResponse>(
      '/token',
      new URLSearchParams({ username, password }),
    );
    return data.access_token;
  } catch (error) {
    throw new Error(textForLoginError(error), { cause: error });
  }
}

function textForLoginError(error: unknown): string {
  if (isAxiosError(error)) {
    if (error.response?.status === HttpStatusCode.Unauthorized) {
      return 'Invalid username or password';
    }

    if (error.response?.status === HttpStatusCode.NotFound) {
      return 'Server does not support authentication. Check your ewoksweb configuration.';
    }
  }

  return 'Sign in failed. Please try again later.';
}

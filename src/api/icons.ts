import { useQueryClient, useSuspenseQuery } from '@tanstack/react-query';
import path from 'path-browserify';

import { type Icon } from '../types';
import { assertDefined } from '../utils/typeGuards';
import { client } from './client';
import {
  type DeleteResponse,
  type IconResponse,
  type ListResponse,
  QueryKey,
} from './models';

async function fetchIconIds() {
  const { data } = await client.get<ListResponse>(`/icons`);
  return data;
}

async function fetchIcon(name: string): Promise<Icon> {
  const { config, data } = await client.get<IconResponse>(`/icon/${name}`);
  const { url } = config;
  assertDefined(url);
  return {
    data_url: data.data_url,
    name: path.basename(url),
  };
}

export async function postIcon(
  iconName: string,
  iconData: string | ArrayBuffer,
): Promise<IconResponse> {
  const { data } = await client.post<IconResponse>(`/icon/${iconName}`, {
    data_url: iconData,
  });

  return data;
}

export async function deleteIcon(name: string): Promise<DeleteResponse> {
  const { data } = await client.delete<DeleteResponse>(`/icon/${name}`);

  return data;
}

async function getIcons(): Promise<Icon[]> {
  const { identifiers: iconNames } = await fetchIconIds();

  return Promise.all(iconNames.map(fetchIcon));
}

export function useIcons(): Icon[] {
  const { data: icons } = useSuspenseQuery({
    queryKey: [QueryKey.Icons],
    queryFn: getIcons,
    staleTime: Infinity,
  });

  assertDefined(icons);

  return icons;
}

export function useInvalidateIcons(): () => void {
  const queryClient = useQueryClient();

  return () => {
    void queryClient.invalidateQueries({ queryKey: [QueryKey.Icons] });
  };
}

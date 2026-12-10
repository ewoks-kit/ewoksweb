import { useSuspenseQuery } from '@tanstack/react-query';

import { type filterParams } from '../types';
import { assertDefined } from '../utils/typeGuards';
import { client } from './client';
import {
  type EwoksJob,
  type ExecutedJobsResponse,
  QueryKey,
  type QueuesResponse,
} from './models';

async function fetchExecutionEvents(
  queryParams: filterParams | undefined,
): Promise<ExecutedJobsResponse> {
  const { data } = await client.get<ExecutedJobsResponse>(`/execution/events`, {
    params: queryParams,
  });
  return data;
}

async function getJobs(): Promise<Map<string, EwoksJob>> {
  const { jobs } = await fetchExecutionEvents(undefined);

  return new Map(jobs.map((events) => [events[0].job_id, events]));
}

export function useExecutedJobs(): Map<string, EwoksJob> {
  const { data } = useSuspenseQuery({
    queryKey: [QueryKey.Jobs],
    queryFn: getJobs,
    staleTime: 5 * 60 * 1000, // 5mn
  });

  assertDefined(data);

  return data;
}

async function getQueues() {
  const { data } = await client.get<QueuesResponse>(`/execution/queues`);
  return data;
}

export function useQueues(): string[] | null {
  const { data } = useSuspenseQuery({
    queryKey: [QueryKey.Queues],
    queryFn: getQueues,
    staleTime: Infinity,
  });
  assertDefined(data);

  return data.queues;
}

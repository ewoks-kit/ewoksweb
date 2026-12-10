import { useQueryClient, useSuspenseQuery } from '@tanstack/react-query';
import { type AxiosResponse } from 'axios';

import { type Task } from '../types';
import { getTaskName } from '../utils';
import { assertDefined } from '../utils/typeGuards';
import { client } from './client';
import {
  type DeleteResponse,
  type ListResponse,
  QueryKey,
  type TaskDescriptionsResponse,
  type TaskResponse,
} from './models';

const TEST_TASKS = new Set([
  'ewokscore.tests.examples.tasks.sumlist.SumList',
  'ewokscore.tests.examples.tasks.sumlist.SumTask',
]);

// Get '/tasks/descriptions'
export async function fetchTaskDescriptions(): Promise<
  AxiosResponse<TaskDescriptionsResponse>
> {
  return client.get<TaskDescriptionsResponse>(`/tasks/descriptions`);
}

// Delete task
export async function deleteTask(
  id: string,
): Promise<AxiosResponse<DeleteResponse>> {
  return client.delete<DeleteResponse>(`/task/${id}`);
}

// Post task
export async function postTask(task: Task): Promise<AxiosResponse<Task>> {
  return client.post<TaskResponse>(`/tasks`, task);
}

// Put task
export function putTask(task: Task): Error | Promise<AxiosResponse<Task>> {
  if (!task.task_identifier) {
    return new Error('Task has no task-identifier');
  }
  return client.put<TaskResponse>(`/task/${task.task_identifier}`, task);
}

// Discover tasks
export async function discoverTasks(moduleNames?: string[]): Promise<string[]> {
  const { data } = await client.post<ListResponse>(`/tasks/discover`, {
    modules: moduleNames,
  });
  const { identifiers } = data;

  if (identifiers.length === 0) {
    throw new Error('No tasks found in this module');
  }

  return identifiers.filter((id) => !TEST_TASKS.has(id));
}

export function useTasks(): Task[] {
  const query = useSuspenseQuery({
    queryKey: [QueryKey.Tasks],
    queryFn: fetchTaskDescriptions,
    staleTime: Infinity,
  });

  const { data: axiosResponse } = query;
  assertDefined(axiosResponse);

  return axiosResponse.data.items.sort((a, b) =>
    getTaskName(a).localeCompare(getTaskName(b)),
  );
}

export function useInvalidateTasks(): () => void {
  const queryClient = useQueryClient();

  return () => {
    void queryClient.invalidateQueries({ queryKey: [QueryKey.Tasks] });
  };
}

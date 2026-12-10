import {
  useQuery,
  useQueryClient,
  type UseQueryResult,
  useSuspenseQuery,
} from '@tanstack/react-query';
import { type AxiosResponse } from 'axios';

import { type Workflow } from '../ewoksTypes';
import { type WorkflowDescription } from '../types';
import { assertDefined } from '../utils/typeGuards';
import { client } from './client';
import {
  type DeleteResponse,
  type ExecuteWorkflowResponse,
  type ExecutionParams,
  QueryKey,
  type WorkflowDescriptionsResponse,
  type WorkflowResponse,
} from './models';

async function fetchWorkflowDescriptions() {
  const response = await client.get<WorkflowDescriptionsResponse>(
    `/workflows/descriptions`,
  );
  return response.data.items.filter((w) => !!w.id);
}

export async function fetchWorkflow(id: string): Promise<WorkflowResponse> {
  const { data } = await client.get<WorkflowResponse>(`/workflow/${id}`);
  return data;
}

export async function postWorkflow(
  workflow: Workflow,
): Promise<AxiosResponse<WorkflowResponse>> {
  return client.post<WorkflowResponse>(`/workflows`, workflow);
}

export async function putWorkflow(
  workflow: Workflow,
): Promise<AxiosResponse<WorkflowResponse>> {
  return client.put<WorkflowResponse>(
    `/workflow/${workflow.graph.id}`,
    workflow,
  );
}

export async function deleteWorkflow(
  id: string,
): Promise<AxiosResponse<DeleteResponse>> {
  return client.delete<DeleteResponse>(`/workflow/${id}`);
}

export async function executeWorkflow(
  workflowId: string,
  params?: ExecutionParams,
): Promise<AxiosResponse<ExecuteWorkflowResponse>> {
  return client.post<ExecuteWorkflowResponse>(`/execute/${workflowId}`, params);
}

export function useWorkflow(id: string | undefined): WorkflowResponse | null {
  const { data } = useSuspenseQuery({
    queryKey: [QueryKey.Workflow, id],
    queryFn: async () => {
      return id ? fetchWorkflow(id) : null;
    },
    staleTime: Infinity,
  });
  return data;
}

export function useWorkflowDescriptionsDLE(): UseQueryResult<
  WorkflowDescription[]
> {
  return useQuery({
    queryKey: [QueryKey.WorkflowDescriptions],
    queryFn: fetchWorkflowDescriptions,
    staleTime: Infinity,
  });
}

export function useWorkflowIds(): Set<string> {
  const query = useSuspenseQuery({
    queryKey: [QueryKey.WorkflowDescriptions],
    queryFn: fetchWorkflowDescriptions,
    staleTime: Infinity,
  });

  const { data: workflowDescriptions } = query;
  assertDefined(workflowDescriptions);

  return new Set(workflowDescriptions.map((d) => d.id));
}

export function useInvalidateWorkflowDescriptions(): () => void {
  const queryClient = useQueryClient();
  return () => {
    void queryClient.invalidateQueries({
      queryKey: [QueryKey.WorkflowDescriptions],
    });
  };
}

export function useInvalidateWorkflow() {
  const queryClient = useQueryClient();
  return (workflowId: string): void => {
    void queryClient.invalidateQueries({
      queryKey: [QueryKey.Workflow, workflowId],
    });
  };
}

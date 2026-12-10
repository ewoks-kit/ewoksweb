import { type Edge, useReactFlow } from '@xyflow/react';
import { useState } from 'react';

import {
  putWorkflow,
  useInvalidateWorkflow,
  useInvalidateWorkflowDescriptions,
  useWorkflowIds,
} from '../api/workflows';
import { type Status } from '../edition/TopAppBar/models';
import useSnackbarStore from '../store/useSnackbarStore';
import useWorkflowHistory from '../store/useWorkflowHistory';
import useWorkflowStore from '../store/useWorkflowStore';
import { WorkflowSource } from '../types';
import { getEdgesData, getNodesData, toEwoksWorkflow } from '../utils';
import { type SaveWorkflowState } from './models';

export function useSaveWorkflow(): SaveWorkflowState {
  const displayedWorkflowInfo = useWorkflowStore((state) => state.workflowInfo);
  const rfInstance = useReactFlow();
  const workflowIds = useWorkflowIds();
  const invalidateWorkflowDescriptions = useInvalidateWorkflowDescriptions();
  const invalidateWorkflow = useInvalidateWorkflow();
  const [isDialogOpen, setDialogOpen] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const rootWorkflowSource = useWorkflowStore((state) => state.workflowSource);
  const showSuccessMsg = useSnackbarStore((state) => state.showSuccessMsg);
  const resetWorkflowHistory = useWorkflowHistory(
    (state) => state.resetWorkflowHistory,
  );
  const pushToWorkflowHistory = useWorkflowHistory(
    (state) => state.pushToWorkflowHistory,
  );

  async function handleSave(): Promise<boolean> {
    // If the workflow does not exist on the server or was imported from disk, open dialog asking the user for a name
    if (
      rootWorkflowSource === WorkflowSource.Disk ||
      !workflowIds.has(displayedWorkflowInfo.id)
    ) {
      setDialogOpen(true);
      return false;
    }

    if (rootWorkflowSource === WorkflowSource.Empty) {
      throw new Error('No graph exists to save!');
    }

    const nodes = rfInstance.getNodes();
    const edges = rfInstance.getEdges();
    const nodesData = getNodesData();
    const edgesData = getEdgesData();

    await putWorkflow(
      toEwoksWorkflow(
        displayedWorkflowInfo,
        nodes,
        edges,
        nodesData,
        edgesData,
      ),
    );
    invalidateWorkflowDescriptions();
    invalidateWorkflow(displayedWorkflowInfo.id);
    resetWorkflowHistory();
    // Add the new workflow to history to act as reference for the next edit
    pushToWorkflowHistory(
      nodesData,
      edgesData,
      displayedWorkflowInfo,
      nodes,
      edges,
    );
    showSuccessMsg('Graph saved successfully!');
    setStatus('success');
    return true;
  }

  return {
    isDialogOpen,
    setDialogOpen,
    status,
    setStatus,
    handleSave,
  };
}

export function useUpdateEdge() {
  const { setEdges, getEdges } = useReactFlow();

  return (newEdge: Edge): void => {
    const newEdges = [
      ...getEdges().filter((edge) => edge.id !== newEdge.id),
      newEdge,
    ];

    setEdges(newEdges);
  };
}

import {
  type Edge,
  type Node,
  useEdgesStore,
  useNodesStore,
  useShallow,
} from '@xyflow/react';

import useWorkflowHistory from './useWorkflowHistory';

export function useNodesIds(): string[] {
  return useNodesStore(useShallow((state) => [...state.nodeLookup.keys()]));
}

export function useNodesLength(): number {
  return useNodesStore((state) => state.nodes.length);
}

export function useSelectedElement(): Node | Edge | undefined {
  const nodeSelected = useNodesStore((state) =>
    state.nodes.find((node) => node.selected),
  );
  const edgeSelected = useEdgesStore((state) =>
    state.edges.find((edge) => edge.selected),
  );
  return nodeSelected ?? edgeSelected;
}

export function useWorkflowHasChanges(): boolean {
  return useWorkflowHistory((state) => state.workflowHistory.length > 1);
}

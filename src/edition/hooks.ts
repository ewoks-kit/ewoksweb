import { useEventListener } from '@react-hookz/web';
import { useReactFlow } from '@xyflow/react';
import { type RefCallback, useCallback, useState } from 'react';
import { type Path } from 'wouter';
import { type navigate, useBrowserLocation } from 'wouter/use-browser-location';

import { useNodesIds, useWorkflowHasChanges } from '../store/graph-hooks';
import useNodeDataStore from '../store/useNodeDataStore';
import { type RFNode } from '../types';
import { getNodeData } from '../utils';
import { assertDefined, assertNodeDataDefined } from '../utils/typeGuards';
import { generateNewNodeId } from './utils';

export function useLocationWithWarningPrompt(): [Path, typeof navigate] {
  const [location, setLocation] = useBrowserLocation();
  const workflowHasChanges = useWorkflowHasChanges();

  const displayWarning = location === '/edit' && workflowHasChanges;

  useEventListener(globalThis, 'beforeunload', (event: BeforeUnloadEvent) => {
    if (displayWarning) {
      event.preventDefault();
    }
  });

  return [
    location,
    (newLocation, options) => {
      if (!displayWarning) {
        setLocation(newLocation, options);
        return;
      }
      // eslint-disable-next-line no-alert
      const perfomNavigation = globalThis.confirm(
        'There are unsaved changes that will be lost when navigating to another page. Do you want to continue?',
      );

      if (perfomNavigation) {
        setLocation(newLocation, options);
      }
    },
  ];
}

export function useCloneNode() {
  const rfInstance = useReactFlow();
  const nodesIds = useNodesIds();
  const setNodeData = useNodeDataStore((state) => state.setNodeData);

  return (id: string): void => {
    const nodeData = getNodeData(id);
    assertNodeDataDefined(nodeData, id);
    const { task_props } = nodeData;
    const nodeToClone = rfInstance.getNode(id);
    assertDefined(nodeToClone);

    const clone: RFNode = {
      ...nodeToClone,
      id: generateNewNodeId(task_props, nodesIds),
      position: {
        x: nodeToClone.position.x + 100,
        y: nodeToClone.position.y + 100,
      },
      data: {},
    };

    rfInstance.addNodes(clone);
    setNodeData(clone.id, nodeData);
  };
}

export function useCssColors(
  colorProperties: string[],
): [string[], RefCallback<HTMLElement>] {
  const [styles, setStyles] = useState<CSSStyleDeclaration>();

  // https://reactjs.org/docs/hooks-faq.html#how-can-i-measure-a-dom-node
  const refCallback: RefCallback<HTMLElement> = useCallback(
    (elem) => setStyles(elem ? globalThis.getComputedStyle(elem) : undefined),
    [],
  );

  if (!styles) {
    // Return `transparent` colors on initial render
    return [colorProperties.map(() => 'transparent'), refCallback];
  }

  const colors = colorProperties.map((p) => styles.getPropertyValue(p).trim());

  return [colors, refCallback];
}

import { FolderOpen } from '@mui/icons-material';
import { useReactFlow } from '@xyflow/react';
import { useRef } from 'react';

import { useTasks } from '../../../api/tasks';
import OpenGraphInput from '../../../general/OpenGraphInput';
import useWorkflowStore from '../../../store/useWorkflowStore';
import { WorkflowSource } from '../../../types';
import ActionMenuItem from './ActionMenuItem';

function UploadMenuItem() {
  const ref = useRef<HTMLInputElement>(null);
  const rfInstance = useReactFlow();
  const tasks = useTasks();

  const setRootWorkflow = useWorkflowStore((state) => state.loadWorkflow);

  return (
    <ActionMenuItem
      onClick={() => {
        ref.current?.click();
      }}
      icon={FolderOpen}
      label="Open from disk"
    >
      <OpenGraphInput
        ref={ref}
        onGraphLoad={(graph) => {
          void setRootWorkflow(graph, rfInstance, tasks, WorkflowSource.Disk);
        }}
        label="Load workflow from disk"
      />
    </ActionMenuItem>
  );
}

export default UploadMenuItem;

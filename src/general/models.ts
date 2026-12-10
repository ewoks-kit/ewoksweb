import { type Dispatch, type SetStateAction } from 'react';

import { type Status } from '../edition/TopAppBar/models';

export interface WorkflowOption {
  id: string;
  category: string;
}

export interface SaveWorkflowState {
  isDialogOpen: boolean;
  setDialogOpen: Dispatch<SetStateAction<boolean>>;
  status: Status;
  setStatus: Dispatch<SetStateAction<Status>>;
  handleSave: () => Promise<boolean>;
}

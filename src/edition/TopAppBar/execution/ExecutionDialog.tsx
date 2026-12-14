import InfoIcon from '@mui/icons-material/Info';
import { Card, CardContent, Table, TableBody } from '@mui/material';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import { useMap } from '@react-hookz/web';
import { nanoid } from 'nanoid';
import { useState } from 'react';
import { useLocation } from 'wouter';

import commonStrings from '../../../commonStrings.json';
import GraphFormDialog from '../../../general/forms/GraphFormDialog';
import { useSaveWorkflow } from '../../../general/hooks';
import useSnackbarStore from '../../../store/useSnackbarStore';
import useWorkflowStore from '../../../store/useWorkflowStore';
import SuspenseBoundary from '../../../suspense/SuspenseBoundary';
import { type NavigationState } from '../../../types';
import { textForError } from '../../../utils';
import AddEntryRow from '../../Sidebar/table/controls/AddEntryRow';
import { type EngineDropdownOption } from '../models';
import styles from './ExecutionDialog.module.css';
import ExecutionOptions from './ExecutionOptions';
import InputTable from './InputTable';
import { EMPTY_INPUT, type ExecutionInputTableRow } from './models';
import { execute } from './utils';

interface Props {
  open: boolean;
  onClose: (value?: string) => void;
}

export default function ExecutionDialog(props: Props) {
  const { onClose, open } = props;

  const inputRows = useMap<string, ExecutionInputTableRow>();
  const showErrorMsg = useSnackbarStore((state) => state.showErrorMsg);
  const showWarningMsg = useSnackbarStore((state) => state.showWarningMsg);
  const [engine, setEngine] = useState<EngineDropdownOption>('default');
  const [queue, setQueue] = useState<string>('');
  const { isDialogOpen, setDialogOpen, handleSave } = useSaveWorkflow();
  const [_, navigate] = useLocation();

  async function handleSaveExecute() {
    const { workflowInfo } = useWorkflowStore.getState();
    const { id: workflowId } = workflowInfo;
    try {
      const success = await handleSave();

      if (success) {
        await handleExecute(workflowId);
      }
    } catch (saveError) {
      showErrorMsg(textForError(saveError, commonStrings.savingError));
    }
  }

  async function handleExecute(workflowId: string) {
    if (!workflowId) {
      showWarningMsg('Please open a workflow in the canvas to execute');
      return;
    }
    try {
      await execute(workflowId, [...inputRows.values()], engine, queue);
      navigate<NavigationState>('/monitor', {
        state: { workflow: workflowId },
      });
    } catch (executeError) {
      showErrorMsg(textForError(executeError, 'Error in executing workflow.'));
    }
  }

  return (
    <Dialog maxWidth="xl" fullWidth open={open} onClose={() => onClose()}>
      <SuspenseBoundary>
        <GraphFormDialog
          isOpen={isDialogOpen}
          onClose={() => setDialogOpen(false)}
          onSuccess={(workflowId: string) => {
            void handleExecute(workflowId);
          }}
        />
      </SuspenseBoundary>
      <DialogTitle>Execute a workflow</DialogTitle>
      <DialogContent>
        <Card variant="outlined">
          <CardContent>
            <h4>Workflow Inputs</h4>
            <InputTable rows={inputRows} />
            <Table>
              <TableBody>
                <AddEntryRow
                  // False positive: `inputRows` is a state generated through useMap
                  // eslint-disable-next-line @eslint-react/immutability
                  onClick={() => inputRows.set(nanoid(), EMPTY_INPUT)}
                  colSpan={4}
                />
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        <ExecutionOptions
          engine={engine}
          setEngine={setEngine}
          queue={queue}
          setQueue={setQueue}
        />
      </DialogContent>
      <div className={styles.saveWarning}>
        <InfoIcon fontSize="small" />
        The workflow will be saved before execution.
      </div>
      <DialogActions>
        <Button
          onClick={() => {
            void handleSaveExecute();
          }}
          color="primary"
        >
          Save & Execute
        </Button>
        <Button onClick={() => onClose()} color="primary">
          Cancel
        </Button>
      </DialogActions>
    </Dialog>
  );
}

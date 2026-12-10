import { Replay } from '@mui/icons-material';
import { CircularProgress } from '@mui/material';
import { useState } from 'react';

import { executeWorkflow } from '../api/workflows';
import useSnackbarStore from '../store/useSnackbarStore';
import styles from './RerunButton.module.css';

interface Props {
  id: string;
}

function RerunButton(props: Props) {
  const { id } = props;

  const showErrorMsg = useSnackbarStore((state) => state.showErrorMsg);
  const [loading, setLoading] = useState(false);

  async function rerun() {
    setLoading(true);
    try {
      await executeWorkflow(id);
    } catch {
      showErrorMsg('Execution could not start!');
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      className={styles.button}
      type="button"
      onClick={() => {
        void rerun();
      }}
      aria-label="Rerun workflow"
    >
      {loading ? <CircularProgress size="1em" /> : <Replay />}
    </button>
  );
}

export default RerunButton;

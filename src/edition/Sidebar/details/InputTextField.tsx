import { FormControl, TextField } from '@mui/material';

import styles from './Details.module.css';

interface InputTextFieldProps {
  label: string;
  defaultValue: string | undefined;
  onValueSave: (value: string) => void;
}

export default function InputTextField(props: InputTextFieldProps) {
  const { label, defaultValue, onValueSave } = props;
  return (
    <div className={styles.entry}>
      <FormControl variant="standard" fullWidth size="small">
        <TextField
          label={label}
          variant="outlined"
          value={defaultValue || ''}
          margin="dense"
          onChange={(event) => onValueSave(event.target.value)}
          multiline
          slotProps={{
            htmlInput: { 'aria-label': `Edit ${label.toLowerCase()}` },
          }}
        />
      </FormControl>
    </div>
  );
}

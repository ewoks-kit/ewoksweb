import { type StandardTextFieldProps, TextField, Tooltip } from '@mui/material';

import TooltipWrapper from './TooltipWrapper';

interface Props extends StandardTextFieldProps {
  tooltip?: string;
}

function FormField(props: Props) {
  const { tooltip, ref, ...textFieldProps } = props;

  return (
    <TooltipWrapper tooltip={tooltip}>
      <TextField
        ref={ref}
        margin="dense"
        fullWidth
        variant="standard"
        {...textFieldProps}
        slotProps={{
          ...textFieldProps.slotProps,
          htmlInput: textFieldProps.label
            ? { 'aria-label': textFieldProps.label as string }
            : {},
        }}
      />
    </TooltipWrapper>
  );
}

export default FormField;

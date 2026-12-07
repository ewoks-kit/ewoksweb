import { type StandardTextFieldProps, TextField, Tooltip } from '@mui/material';
import { type ReactElement, useMemo, Fragment } from 'react';

interface Props extends StandardTextFieldProps {
  tooltip?: string;
}

function FormField(props: Props) {
  const { tooltip, ref, ...textFieldProps } = props;

  const Wrapper = useMemo(
    () =>
      tooltip
        ? ({ children }: { children: ReactElement }) => (
            <Tooltip arrow title={tooltip}>
              {children}
            </Tooltip>
          )
        : Fragment,
    [tooltip],
  );

  return (
    <Wrapper>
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
    </Wrapper>
  );
}

export default FormField;

import { Tooltip } from '@mui/material';
import { type PropsWithChildren, type ReactElement } from 'react';

interface Props extends PropsWithChildren {
  tooltip?: string;
}

function TooltipWrapper(props: Props): ReactElement {
  const { tooltip, children } = props;
  if (!tooltip) {
    return children as ReactElement;
  }

  return (
    <Tooltip arrow title={tooltip}>
      {children as ReactElement}
    </Tooltip>
  );
}

export default TooltipWrapper;

import { type ChangeEvent, type Ref } from 'react';

import { type Workflow } from '../ewoksTypes';
import { loadGraphFromFile as graphFromFileLoader } from '../utils';

interface Props {
  onGraphLoad: (graph: Workflow) => void;
  label: string;
  ref?: Ref<HTMLInputElement>;
}

function OpenGraphInput(props: Props) {
  const { onGraphLoad, label, ref } = props;
  const loadGraph = graphFromFileLoader(onGraphLoad);

  return (
    <input
      ref={ref}
      style={{ display: 'none' }}
      aria-label={label}
      type="file"
      onChange={(e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) {
          return;
        }

        loadGraph(file);
      }}
    />
  );
}

export default OpenGraphInput;

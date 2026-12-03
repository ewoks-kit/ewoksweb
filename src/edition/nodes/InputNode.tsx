import { type NodeProps } from '@xyflow/react';

import useNodeDataStore from '../../store/useNodeDataStore';
import SuspenseBoundary from '../../suspense/SuspenseBoundary';
import { DEFAULT_NODE_VALUES } from '../../utils/defaultValues';
import { assertNodeDataDefined } from '../../utils/typeGuards';
import { GRAPH_INPUT_ICON } from '../utils';
import NodeIcon from './NodeIcon';
import NodeLabel from './NodeLabel';
import styles from './Nodes.module.css';
import OutputHandle from './OutputHandle';

function InputNode(props: NodeProps) {
  const { id } = props;
  const nodeData = useNodeDataStore((state) => state.nodesData.get(id));
  assertNodeDataDefined(nodeData, id);
  const { ui_props: uiProps } = nodeData;

  const { borderColor } = uiProps;
  const { withImage = DEFAULT_NODE_VALUES.uiProps.withImage } = uiProps;

  return (
    <div className={styles.inputNode} style={{ borderColor }}>
      <OutputHandle />
      <NodeLabel id={id} label={nodeData.ewoks_props.label} />
      {withImage && (
        <SuspenseBoundary>
          <NodeIcon nodeId={id} icon={GRAPH_INPUT_ICON} />
        </SuspenseBoundary>
      )}
    </div>
  );
}

export default InputNode;

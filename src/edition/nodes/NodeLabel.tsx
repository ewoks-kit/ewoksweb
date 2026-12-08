import styles from './NodeLabel.module.css';
import { formatId } from './utils';

interface Props {
  id: string;
  label?: string;
}

function NodeLabel(props: Props) {
  const { id, label } = props;

  return <div className={styles.content}>{label || formatId(id)}</div>;
}

export default NodeLabel;

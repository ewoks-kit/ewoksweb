import { Event as EventIcon } from '@mui/icons-material';
import ReactTimeago from 'react-timeago';

import styles from './WorkflowItem.module.css';
import { useEffect, useState } from 'react';

interface Props {
  time: string;
}

const ONE_DAY_IN_MS = 24 * 3600 * 1000;

function StartTimeInfo(props: Props) {
  const { time } = props;

  const startDate = new Date(time);
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const interval = setInterval(() => {
      setNow(Date.now());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={styles.time}>
      <EventIcon fontSize="small" />
      {now.valueOf() - startDate.valueOf() < ONE_DAY_IN_MS ? (
        <ReactTimeago date={startDate.toString()} />
      ) : (
        startDate.toString()
      )}
    </div>
  );
}

export default StartTimeInfo;

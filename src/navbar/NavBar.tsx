import { Link, useSearchParams } from 'wouter';
import { useHistoryState } from 'wouter/use-browser-location';

import { useAuthEnabled } from '../AuthStatusProvider';
import useAuthStore from '../store/useAuthStore';
import useWorkflowStore from '../store/useWorkflowStore';
import { type NavigationState } from '../types';
import { isString } from '../utils/typeGuards';
import styles from './NavBar.module.css';
import NavLink from './NavLink';
import useNavBarElementStore from './useNavBarElementStore';

function NavBar() {
  const state = useHistoryState<NavigationState | undefined>();
  const [searchParams] = useSearchParams();

  const setElement = useNavBarElementStore((st) => st.setElement);
  const displayedWorkflowInfo = useWorkflowStore((st) => st.workflowInfo);

  const workflow = state?.workflow || searchParams.get('workflow');

  const authEnabled = useAuthEnabled();
  const token = useAuthStore((store) => store.token);
  // Hide the links for unauthenticated users if auth is enabled
  const displayLinks = !(authEnabled && !token);

  return (
    <div
      className={styles.navbar}
      ref={(elem) => setElement(elem ?? undefined)}
    >
      <nav className={styles.navlinks}>
        <div className={styles.title}>
          <Link to="/">EwoksWeb</Link>
        </div>
        {displayLinks && (
          <>
            <NavLink
              href="/edit"
              searchParams={isString(workflow) ? { workflow } : {}}
            >
              Edit
            </NavLink>
            <NavLink
              href="/monitor"
              state={{ workflow: displayedWorkflowInfo.id }}
            >
              Monitor
            </NavLink>
          </>
        )}
      </nav>
    </div>
  );
}

export default NavBar;

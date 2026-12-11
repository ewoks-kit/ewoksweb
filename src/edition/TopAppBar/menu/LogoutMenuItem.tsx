import { Logout } from '@mui/icons-material';

import useAuthStore from '../../../store/useAuthStore';
import ActionMenuItem from './ActionMenuItem';

function LogoutMenuItem() {
  const token = useAuthStore((store) => store.token);
  const logout = useAuthStore((store) => store.logout);

  if (!token) {
    return null;
  }

  return (
    <ActionMenuItem icon={Logout} label="Log out" onClick={() => logout()} />
  );
}

export default LogoutMenuItem;

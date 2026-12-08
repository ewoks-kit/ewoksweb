import MoreVertIcon from '@mui/icons-material/MoreVert';
import { IconButton, Menu } from '@mui/material';
import React from 'react';

import SuspenseBoundary from '../../../suspense/SuspenseBoundary';
import styles from './ActionMenu.module.css';
import { ActionMenuContext } from './ActionMenuContext';
import DeleteMenuItem from './DeleteMenuItem';
import DownloadMenuItem from './DownloadMenuItem';
import ExecutionMenuItem from './ExecutionMenuItem';
import LogoutMenuItem from './LogoutMenuItem';
import NewTaskMenuItem from './NewTaskMenuItem';
import OpenDrawerMenuItem from './OpenDrawerMenuItem';
import OpenNewWorkflowMenuItem from './OpenNewWorkflowMenuItem';
import SaveAsMenuItem from './SaveAsMenuItem';
import UploadMenuItem from './UploadMenuItem';

export default function OpenActionMenuButton() {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  function handleClick(event: React.MouseEvent<HTMLElement>) {
    setAnchorEl(event.currentTarget);
  }

  const open = anchorEl !== null;
  function onClose() {
    setAnchorEl(null);
  }

  return (
    <div>
      <IconButton
        className={styles.openMenuButton}
        aria-controls="navbar-dropdown-menu"
        aria-haspopup="true"
        color="inherit"
        onClick={handleClick}
        aria-label="Open menu with more actions"
        size="large"
      >
        <MoreVertIcon />
      </IconButton>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={onClose}
        id="navbar-dropdown-menu"
        slotProps={{ paper: { className: styles.paper } }}
        keepMounted
        elevation={0}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'center',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'center',
        }}
      >
        <ActionMenuContext value={{ open, onClose }}>
          <SuspenseBoundary>
            <OpenNewWorkflowMenuItem />
          </SuspenseBoundary>
          <SuspenseBoundary>
            <UploadMenuItem />
          </SuspenseBoundary>
          <DownloadMenuItem />
          <ExecutionMenuItem />
          <SaveAsMenuItem />
          <DeleteMenuItem />
          <OpenDrawerMenuItem />
          <NewTaskMenuItem />
          <LogoutMenuItem />
        </ActionMenuContext>
      </Menu>
    </div>
  );
}

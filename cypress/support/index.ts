import './commands';

import { mount } from 'cypress/react';

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Cypress {
    interface Chainable {
      mount: typeof mount;
      loadApp: () => void;
      loadGraph: (name: string) => void;
      loadAppWithoutGraph: () => void;
      saveNewWorkflow: (name: string) => void;
      deleteWorkflow: (name: string) => void;
      dragNodeInCanvas: (task_identifier: string) => void;
      hasNavBarLabel: (label: string) => void;
      hasVisibleNodes: (expectedNumberOfNodes: number) => void;
      hasVisibleEdges: (expectedNumberOfEdges: number) => void;
      findNode: (nodeLabel: string | RegExp) => Chainable;
    }
  }
}

Cypress.Commands.add('mount', mount);

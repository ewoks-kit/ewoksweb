import { nanoid } from 'nanoid';

before(() => {
  cy.visit('http://localhost:3000/monitor');
});

it('should redirect to monitor page and display "Success" when successfully executing a workflow', () => {
  cy.visit('http://localhost:3000/edit');
  cy.loadGraph('demo');

  cy.findByRole('button', { name: 'Open menu with more actions' }).click();

  cy.findByRole('menuitem', { name: /^Execute workflow/ }).click();
  cy.findByRole('button', { name: 'Save & Execute' }).click();
  cy.waitForStableDOM();

  cy.location().should((loc) => {
    expect(loc.pathname).to.eq('/monitor');
  });

  // Wait until socket messages are sent
  cy.wait(1000);

  cy.findAllByRole('listitem')
    .first()
    .within(() => {
      cy.findByText('demo').should('exist');
      cy.findByText('Success').should('exist');
    });
});

it('should be able to display the status of another workflow (even if it cannot be executed)', () => {
  cy.visit('http://localhost:3000/edit');
  cy.loadGraph('Ewoks-Tasks');

  cy.findByRole('button', { name: 'Open menu with more actions' }).click();
  cy.findByRole('menuitem', { name: /^Execute workflow/ }).click();
  cy.findByRole('button', { name: 'Save & Execute' }).click();
  cy.waitForStableDOM();

  cy.location().should((loc) => {
    expect(loc.pathname).to.eq('/monitor');
  });

  // Wait until socket messages are sent
  cy.wait(1000);

  cy.findAllByRole('listitem')
    .first()
    .within(() => {
      // Text can be split over two lines
      cy.findByText(/Ewoks-\s?Tasks/).should('exist');
      cy.findByText('Failed').should('exist');
    });
});

it('should execute the workflow saved under a new name when loaded from disk', () => {
  cy.visit('http://localhost:3000/edit');
  const newId = `renamed-${nanoid()}`;

  cy.loadAppWithoutGraph();
  cy.findByRole('button', { name: 'Open menu with more actions' }).click();
  cy.findByRole('menuitem', { name: 'Open from disk' }).click();
  cy.findByLabelText('Load workflow from disk').selectFile(
    'cypress/fixtures/workflow2.json',
    {
      // needed since the input is hidden
      force: true,
    },
  );
  cy.waitForStableDOM();
  cy.hasNavBarLabel('workflow2');

  cy.findByRole('button', { name: 'Open menu with more actions' }).click();
  cy.findByRole('menuitem', { name: /^Execute workflow/ }).click();

  cy.intercept('POST', 'api/**/execute/*', (req) => {
    req.reply({});
  }).as('executeRequest');

  cy.findByRole('button', { name: 'Save & Execute' }).click();
  cy.findByRole('textbox', { name: 'Name' }).clear().type(newId);
  cy.findByRole('button', { name: 'Save workflow' }).click();

  cy.wait('@executeRequest')
    .its('request.url')
    .should('match', new RegExp(`/execute/${newId}$`));

  cy.deleteWorkflow(newId);
});

function signIn(username: string, password: string) {
  cy.findByRole('textbox', { name: 'Username' }).type(username);
  cy.findByLabelText('Password').type(password);
  cy.findByRole('button', { name: 'Sign in' }).click();
}

beforeEach(() => {
  cy.visit('http://localhost:3000/edit');
});

it('redirects to the login page when not signed in', () => {
  cy.location('pathname').should('eq', '/login');
  cy.location('search').should('eq', '?next=%2Fedit');
  cy.findByRole('heading', { name: 'Sign in' }).should('be.visible');
  cy.findByRole('navigation').should('not.exist');
});

it('shows an error in case of bad credentials', () => {
  signIn('alice', 'wrong');

  cy.findByRole('alert').should('have.text', 'Invalid username or password');
  cy.location('pathname').should('eq', '/login');
});

it('signs in and goes back to the requested page', () => {
  signIn('alice', 'wonderland');

  cy.location('pathname').should('eq', '/edit');
  cy.findByRole('navigation').should('be.visible');
  cy.get('.react-flow').should('be.visible');
});

it('stays signed in after a reload', () => {
  signIn('alice', 'wonderland');
  cy.location('pathname').should('eq', '/edit');

  cy.reload();
  cy.location('pathname').should('eq', '/edit');
  cy.findByRole('navigation').should('be.visible');
});

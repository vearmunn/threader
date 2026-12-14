/**
 * - Login spec
 *   - should display login page correctly
 *   - should display alert when email is empty
 *   - should display alert when password is empty
 *   - should display alert when email and password are wrong
 *   - should display threads page when email and password are correct
 */

describe('template spec', () => {
  beforeEach(() => {
    cy.visit('http://localhost:5173/');
  });

  it('should display login page correctly', () => {
    cy.visit('http://localhost:5173/');

    cy.get('input[placeholder="Email"]').should('be.visible');
    cy.get('input[placeholder="Password"]').should('be.visible');
    cy.get('button').contains(/^Login$/).should('be.visible');
  });

  it('should display alert when email is empty', () => {
    cy.get('button').contains(/^Login$/).click();

    cy.on('window:alert', (str) => {
      expect(str).to.equal('"email" is not allowed to be empty');
    });
  });

  it('should display alert when password is empty', () => {
    cy.get('input[placeholder="Email"]').type('testuser@gmail.com');

    cy.get('button').contains(/^Login$/).click();

    cy.on('window:alert', (str) => {
      expect(str).to.equal('"password" is not allowed to be empty');
    });
  });

  it('should display alert when email and password are wrong', () => {
    cy.get('input[placeholder="Email"]').type('testuser@gmail.com');

    cy.get('input[placeholder="Password"]').type('wrong_password');

    cy.get('button').contains(/^Login$/).click();

    cy.on('window:alert', (str) => {
      expect(str).to.equal('Email or password is wrong');
    });
  });

  it('should display threads page when email and password are correct', () => {
    cy.get('input[placeholder="Email"]').type('fir@gmail.com');

    cy.get('input[placeholder="Password"]').type('123456');

    cy.get('button').contains(/^Login$/).click();

    // Check login API
    cy.wait('@loginRequest').then(({ response }) => {
      expect(response.statusCode).to.equal(200);
    });

    // Check navigation
    cy.url().should('eq', 'http://localhost:5173/');

    // Check homepage data requests
    cy.wait('@threadsRequest');
    cy.wait('@usersRequest');

    cy.get('.thread-list').should('be.visible');
    cy.get('button').contains('+ Add Thread').should('be.visible');

    cy.get('nav').contains('Threads').should('be.visible');
    cy.get('nav').contains('Leaderboards').should('be.visible');
    cy.get('button').contains(/^Signout$/).should('be.visible');
  });
});
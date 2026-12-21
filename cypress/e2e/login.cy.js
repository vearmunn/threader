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
    cy.intercept('POST', '**/login', {
      statusCode: 200,
      body: {
        status: 'success',
        message: 'Login success',
        data: {
          token: 'dummy-access-token',
        },
      },
    }).as('loginRequest');

    cy.intercept('GET', '**/users/me', {
      statusCode: 200,
      body: {
        status: 'success',
        message: 'User retrieved successfully',
        data: {
          user: {
            id: 'user-1',
            name: 'Test User',
            email: 'test@example.com',
            avatar: 'https://example.com/avatar.png',
          },
        },
      },
    }).as('profileRequest');

    cy.intercept('GET', '**/threads', {
      statusCode: 200,
      body: {
        status: 'success',
        message: 'Threads retrieved successfully',
        data: {
          threads: [],
        },
      },
    }).as('threadsRequest');

    cy.intercept('GET', '**/users', {
      statusCode: 200,
      body: {
        status: 'success',
        message: 'Users retrieved successfully',
        data: {
          users: [],
        },
      },
    }).as('usersRequest');

    cy.get('input[placeholder="Email"]').type('test@example.com');

    cy.get('input[placeholder="Password"]').type('password123');

    cy.get('button').contains(/^Login$/).click();

    cy.wait('@loginRequest');
    cy.wait('@profileRequest');
    cy.wait('@threadsRequest');
    cy.wait('@usersRequest');

    cy.get('.thread-list').should('be.visible');
    cy.get('button').contains('+ Add Thread').should('be.visible');

    cy.get('nav').contains('Threads').should('be.visible');
    cy.get('nav').contains('Leaderboards').should('be.visible');
    cy.get('button').contains(/^Signout$/).should('be.visible');
  });
});
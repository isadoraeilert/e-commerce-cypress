import { faker } from '@faker-js/faker'

Cypress.Commands.add('NewAccount', () => {
   
   const firstname = faker.person.firstName()
   const lastName = faker.person.lastName()
   const email = faker.internet.email()

   cy.visit('http://www.automationpractice.pl/index.php')
   cy.get('.login').click()
   cy.url().should('eq', 'http://www.automationpractice.pl/index.php?controller=authentication&back=my-account')
   cy.scrollTo('center')
   cy.get('#email_create').type(email)
   cy.get('#SubmitCreate > span').click()
   cy.url().should('eq', 'http://www.automationpractice.pl/index.php?controller=authentication&back=my-account#account-creation')
   cy.get('#id_gender2').click()
   cy.get('#customer_firstname').type(firstname)
   cy.get('#customer_lastname').type(lastName)
   cy.get('#passwd').type('123456')
   cy.get('#days').select('18')
   cy.get('#months').select('April')
   cy.get('#years').select('2002')
   cy.get('#submitAccount > span').click()
   cy.url().should('eq', 'http://www.automationpractice.pl/index.php?controller=my-account')
})
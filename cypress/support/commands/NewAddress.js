import { faker } from '@faker-js/faker'

Cypress.Commands.add('NewAddress', () => {

    const usuario = faker.internet.domainWord()

    cy.get('.address_add > .button > span').click()
    cy.url().should('eq', 'http://www.automationpractice.pl/index.php?controller=address&back=order.php%3Fstep%3D1')
    cy.get('#address1').type('Rua Tal')
    cy.get('#city').type('Qualquer')
    cy.get('#id_state').select('Colorado')
    cy.get('#postcode').type('00000')
    cy.get('#id_country').select('United States')
    cy.get('#phone').type('123456789')
    cy.get('#alias').type(usuario)
    cy.get('#submitAddress > span').click()
    cy.url().should('eq', 'http://www.automationpractice.pl/index.php?controller=order?step=1')
})
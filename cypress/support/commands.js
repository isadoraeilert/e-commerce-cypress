Cypress.Commands.add('AddRemove', () => {
    cy.get('#cart_quantity_up_2_10_0_14292 > span > .icon-plus').click()
    cy.get('#cart_quantity_up_5_24_0_14292 > span > .icon-plus').click()
    cy.get('#cart_quantity_down_2_10_0_14292 > span > .icon-minus').click()
})

Cypress.Commands.add('Cart', () => {
    cy.get('.button-medium > span').click()
    cy.url().should('eq', 'http://www.automationpractice.pl/index.php?controller=order')
})

Cypress.Commands.add('FinalOrder', () => {
    cy.get('.cart_navigation > .button > span').click()
})

Cypress.Commands.add('HomePage', () => {
  cy.get('.logo').click()
  cy.url().should('eq', 'http://www.automationpractice.pl/index.php')
        
})

Cypress.Commands.add('login', () => {
  cy.visit('http://www.automationpractice.pl/index.php')
  cy.get('.login').click()
  cy.url().should('eq', 'http://www.automationpractice.pl/index.php?controller=authentication&back=my-account')
  cy.scrollTo('center')
  cy.get('#email').type('isa123@teste.com')
  cy.get('#passwd').type('123456789')
  cy.get('#SubmitLogin > span').click()
  cy.url().should('eq', 'http://www.automationpractice.pl/index.php?controller=my-account')
        
})

Cypress.Commands.add('OrderComplete', () => {
   cy.get('#cart_navigation > .button > span').click()
   cy.get('.alert').should('be.visible', 'Your order on My Shop is complete.')
        
})

Cypress.Commands.add('Payment', () => {
   cy.get('.bankwire').click()

})

Cypress.Commands.add('Permissions', () => {
    cy.get('#cgv').click()
})

Cypress.Commands.add('ReturnPage', () => {
    cy.get('.sf-menu > :nth-child(1) > [href="http://www.automationpractice.pl/index.php?id_category=3&controller=category"]').click()
    cy.url().should('eq', 'http://www.automationpractice.pl/index.php?id_category=3&controller=category')
})

Cypress.Commands.add('Select', () => {
     cy.get(':nth-child(2) > .product-container > .left-block > .product-image-container > .product_img_link > .replace-2x').scrollIntoView()
     cy.get(':nth-child(2) > .product-container > .left-block > .product-image-container > .product_img_link > .replace-2x').click()
     cy.url().should('eq', 'http://www.automationpractice.pl/index.php?id_product=2&controller=product')
})

Cypress.Commands.add('SelectNew', () => {
     cy.get('#color_8').click()
     cy.get('#group_1').select('M')
     cy.scrollTo('top')
     cy.get('.exclusive > span').click()
})

Cypress.Commands.add('SelectProduct', () => {
  cy.get('.sf-menu > :nth-child(2) > .sf-with-ul').click()
  cy.url().should('eq', 'http://www.automationpractice.pl/index.php?id_category=8&controller=category')
  cy.get('.last-in-line > .product-container > .left-block > .product-image-container > .product_img_link > .replace-2x').scrollIntoView()
  cy.get('.last-in-line > .product-container > .left-block > .product-image-container > .product_img_link > .replace-2x').click()
  cy.url().should('eq', 'http://www.automationpractice.pl/index.php?id_product=5&controller=product')
})

Cypress.Commands.add('SelectSpecifications', () => {
    cy.get('#group_1').select('M')
    cy.get('#color_14').click()
    cy.get('.exclusive > span').click()
    cy.get('.continue > span').click()
    cy.scrollTo('top')
})
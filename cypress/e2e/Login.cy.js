describe('Login', () => {

    it('Login with Success', () => {
        cy.login()

    })

    it('Invalid Email', () => {
        cy.visit('http://www.automationpractice.pl/index.php')
        cy.get('.login').click()
        cy.get('#email').type('email.errado.com')
        cy.get('#passwd').type('123456789')
        cy.get('#SubmitLogin').click()

    })

    it('Invalid Password', () => {
        cy.visit('http://www.automationpractice.pl/index.php')
        cy.get('.login').click()
        cy.get('#email').type('email@certo.com')
        cy.get('#passwd').type('123')
        cy.get('#SubmitLogin').click()

    })
})
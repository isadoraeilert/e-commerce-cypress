describe('First Purchase', () => {

    it('First Purchase', () => {
        cy.login('isa123@teste.com', '123456789')

        //Acessa a página inicial
        cy.HomePage()

        //Acessa página do produto e seleciona o produto
        cy.SelectProduct()

        //Seleciona especificações obrigatórias do produto
        cy.SelectSpecifications()

        //Retorna à página de produtos
        cy.ReturnPage()
        
        //Seleciona produto
        cy.Select()

        //Seleciona especficiações obrigatórias do produto
        cy.SelectNew()

        //Segue para o carrinho da compra
        cy.Cart()

        //Adiciona e remove produtos do carrinho
        cy.AddRemove()

        //Segue para finalização do pedido
        cy.FinalOrder()

        cy.url().should('eq', 'http://www.automationpractice.pl/index.php?controller=order&step=1')

        //Adiciona novo endereço de entrega
        cy.NewAddress()

        //Segue para finalização do pedido
        cy.FinalOrder()

        cy.url().should('eq', 'http://www.automationpractice.pl/index.php?controller=order')

        //Aceita permissões obrigatórias
        cy.Permissions()

        cy.FinalOrder()

        //Segue para forma de pagamento
        cy.Payment()

        //Finaliza a compra
        cy.OrderComplete()
    })
})
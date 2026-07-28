Feature: Compra de produtos no Swag Labs Mobile App

  Background:
    Given que estou na tela de login do aplicativo Swag Labs
    When realizo login com usuário válido

  Scenario: Realizar compra de um produto no Swag Labs

    When seleciono o produto "Sauce Labs Backpack"
    Then devo visualizar o nome do produto "Sauce Labs Backpack"
    And devo visualizar o preço do produto "$29.99"
    When adiciono o produto ao carrinho
    And acesso o carrinho de compras
    Then devo visualizar o produto no carrinho "Sauce Labs Backpack"
    When avanço para o checkout
    And preencho os dados do cliente
    Then devo visualizar o produto no resumo "Sauce Labs Backpack"
    And devo visualizar as informações de pagamento
    And devo visualizar as informações de entrega
    When finalizo a compra
    Then devo visualizar a confirmação da compra

  Scenario Outline: Realizar compra de dois produtos no Swag Labs

    When seleciono o primeiro produto "<produto1>"
    Then devo visualizar o nome do produto "<produto1>"
    And devo visualizar o preço do produto "<preco1>"
    When adiciono o produto ao carrinho
    And retorno para o catálogo
    When seleciono o segundo produto "<produto2>"
    Then devo visualizar o nome do produto "<produto2>"
    And devo visualizar o preço do produto "<preco2>"
    When adiciono o produto ao carrinho
    And acesso o carrinho de compras
    Then devo visualizar o produto no carrinho "<produto1>"
    And devo visualizar o produto no carrinho "<produto2>"
    When avanço para o checkout
    And preencho os dados do cliente
    Then devo visualizar o produto no resumo "<produto1>"
    And devo visualizar o produto no resumo "<produto2>"
    And devo visualizar as informações de pagamento
     And devo visualizar as informações de entrega
    And devo visualizar o valor total da compra
    When finalizo a compra
    Then devo visualizar a confirmação da compra


Examples:


| produto1                | preco1  | produto2                  | preco2 |
| Sauce Labs Backpack     | $29.99  | Sauce Labs Bike Light     | $9.99  |
| Sauce Labs Bolt T-Shirt | $15.99  | Sauce Labs Fleece Jacket  | $49.99 |
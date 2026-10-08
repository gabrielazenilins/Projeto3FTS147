# Swag Labs Mobile: Testes Automatizados (Android)

Automação de testes mobile do aplicativo **Swag Labs Mobile App** (Android) com **WebdriverIO**, **Appium** e **UiAutomator2**, escrita em **JavaScript** com **Cucumber/Gherkin (BDD)** e **Page Object Model**. Os cenários cobrem o fluxo completo de compra: login, consulta de produtos (nome e preço), carrinho, checkout, resumo do pedido e confirmação, incluindo um `Scenario Outline` com duas combinações de produtos.

> Projeto de portfólio desenvolvido na Formação em Teste de Software e Qualidade (QA) da Iterasys.

📹 **Vídeo de demonstração:** https://www.loom.com/share/63ced2e8d5344703858b739a9222500b

## O que é testado

Os cenários estão em `features/Compra.feature`, escritos em Gherkin (em português). Todos começam com um `Background` que abre o aplicativo na tela de login e faz login com o usuário de demonstração do app (`standard_user`).

### Cenário 1: Realizar compra de um produto

1. Seleciona o produto **Sauce Labs Backpack** e valida o nome e o preço (US$ 29.99) na tela de detalhes.
2. Adiciona ao carrinho, abre o carrinho e confirma o produto.
3. Avança para o checkout e preenche os dados do cliente.
4. No resumo, valida o produto, as informações de pagamento e as de entrega.
5. Finaliza a compra e valida a tela de confirmação.

### Cenário 2: Realizar compra de dois produtos (`Scenario Outline`)

Executado uma vez para cada linha da tabela de exemplos:

1. Seleciona o primeiro produto, valida nome e preço, adiciona ao carrinho e volta ao catálogo.
2. Seleciona o segundo produto, valida nome e preço e adiciona ao carrinho.
3. Abre o carrinho e confirma os dois produtos.
4. Faz o checkout e, no resumo, valida os dois produtos, o pagamento, a entrega e o **valor total**, calculado pelo teste a partir da soma dos preços dos produtos.
5. Finaliza a compra e valida a confirmação.

| Execução | Produto 1 | Preço 1 | Produto 2 | Preço 2 |
|---|---|---|---|---|
| 1 | Sauce Labs Backpack | $29.99 | Sauce Labs Bike Light | $9.99 |
| 2 | Sauce Labs Bolt T-Shirt | $15.99 | Sauce Labs Fleece Jacket | $49.99 |

**Total:** 3 execuções (1 do cenário simples e 2 do `Scenario Outline`).

## Arquitetura

- **BDD com Cucumber:** os cenários em Gherkin ficam em `features/`, e cada passo é ligado ao código em `features/step-definitions/`.
- **Page Object Model:** uma classe para cada tela do aplicativo (login, produtos, detalhes do produto, carrinho, informações do checkout, resumo e confirmação). Os passos só chamam métodos dessas classes.
- **Dados entre passos:** um mapa guardado no contexto do cenário relaciona cada produto ao preço validado na tela de detalhes. Esse mapa é reutilizado nas validações do carrinho e do resumo e no cálculo do valor total.
- **Isolamento dos cenários (`support/hooks.js`):** antes de cada cenário a sessão do Appium é recarregada e o mapa de produtos é zerado, para que um cenário não dependa do anterior.
- **Localizadores:** acessibility id (como o carrinho) e `UiSelector` do UiAutomator2.

## Estrutura do projeto

```
swaglabs-mobile-testing/
├── features/
│   ├── Compra.feature            # cenários em Gherkin
│   ├── step-definitions/
│   │   └── compra.steps.js       # ligação entre os passos e as telas
│   └── pageobjects/
│       ├── LoginPage.js
│       ├── ProductsPage.js
│       ├── ProductDetailsPage.js
│       ├── CartPage.js
│       ├── CheckoutInformationPage.js
│       ├── CheckoutOverviewPage.js
│       └── CheckoutCompletePage.js
├── support/
│   └── hooks.js                  # Before/After dos cenários
├── wdio.conf.js                  # configuração do WebdriverIO, Appium e Cucumber
├── docs.txt                      # dados do aplicativo (pacote e activity)
├── package.json
└── README.md
```

## Tecnologias

| Tecnologia | Uso |
|---|---|
| WebdriverIO 9 | Framework de automação e execução |
| Appium 3 + UiAutomator2 | Automação do aplicativo Android |
| JavaScript (Node.js) | Linguagem dos testes |
| Cucumber / Gherkin | Cenários em BDD |
| Page Object Model | Organização e reuso do código das telas |
| Git e GitHub | Versionamento |

## Ambiente de teste

| Item | Valor |
|---|---|
| Aplicativo | Swag Labs Mobile App |
| Pacote (`appPackage`) | `com.swaglabsmobileapp` |
| Activity inicial (`appActivity`) | `com.swaglabsmobileapp.SplashActivity` |
| Plataforma | Android (emulador Google APIs, versão 16.0) |
| Driver | UiAutomator2 |
| Servidor Appium | Local, porta 4723, iniciado automaticamente pelo `@wdio/appium-service` |

## Como executar

### Pré-requisitos

- [Node.js](https://nodejs.org/) (versão LTS)
- JDK e [Android Studio](https://developer.android.com/studio), com o Android SDK e a variável `ANDROID_HOME` configurados
- Um **emulador Android** criado e **iniciado** (o projeto foi configurado para a versão 16.0)
- O aplicativo **Swag Labs Mobile** (app de demonstração da Sauce Labs) **instalado no emulador**. O APK não está neste repositório, e a configuração abre o app pelo pacote e pela activity.

### Passo a passo

```bash
# 1. Clonar o repositório
git clone https://github.com/gabrielazenilins/swaglabs-mobile-testing.git
cd swaglabs-mobile-testing

# 2. Instalar as dependências
npm install

# 3. Com o emulador aberto e o app instalado, executar os testes
npm run wdio
```

Se o Appium reclamar que não encontrou o driver, instale-o com:

```bash
npx appium driver install uiautomator2
```

O resultado aparece no terminal, no formato do reporter `spec` do WebdriverIO.

## Observações

- O usuário `standard_user` é a conta de demonstração do próprio aplicativo. Não há dados reais.
- A versão do Android e o nome do dispositivo estão em `wdio.conf.js`. Se o seu emulador for diferente, ajuste `appium:deviceName` e `appium:platformVersion`.
- Os preços dos produtos estão nos cenários. Se o app de demonstração mudar um preço, atualize a tabela de exemplos.

## Autora

**Gabriela Zeni Lins**: Engenheira Química em transição para QA, com formação em Teste de Software e Qualidade pela Iterasys.

- LinkedIn: https://www.linkedin.com/in/gabrielazenilins/
- GitHub: https://github.com/gabrielazenilins

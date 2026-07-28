const {Given,When,Then} = require('@wdio/cucumber-framework');


const LoginPage = require('../pageobjects/LoginPage');
const ProductsPage = require('../pageobjects/ProductsPage');
const ProductDetailsPage = require('../pageobjects/ProductDetailsPage');
const CartPage = require('../pageobjects/CartPage');
const CheckoutInformationPage = require('../pageobjects/CheckoutInformationPage');
const CheckoutOverviewPage = require('../pageobjects/CheckoutOverviewPage');
const CheckoutCompletePage = require('../pageobjects/CheckoutCompletePage');



Given('que estou na tela de login do aplicativo Swag Labs', async function () {

        await LoginPage.validarTelaLogin();

    });


When('realizo login com usuário válido', async function () {

        await LoginPage.realizarLogin('standard_user','secret_sauce'
        );

    });


When('seleciono o produto {string}',async function(produto){

        this.produtoAtual = produto;

        await ProductsPage.selecionarProduto(produto);

    });


When('seleciono o primeiro produto {string}', async function(produto){

        this.produtoAtual = produto;

        await ProductsPage.selecionarProduto(produto);

    });


When('seleciono o segundo produto {string}',async function(produto){

        this.produtoAtual = produto;

        await ProductsPage.selecionarProduto(produto);

    });


Then('devo visualizar o nome do produto {string}', async function(nomeProduto) {

        await ProductDetailsPage.validarNomeProduto(nomeProduto);

    });

Then('devo visualizar o preço do produto {string}',async function(precoProduto) {
        await ProductDetailsPage.validarPrecoProduto(precoProduto);
        this.produtosSelecionados[this.produtoAtual] = precoProduto; 
    });

When('adiciono o produto ao carrinho',async function(){

        await ProductDetailsPage.adicionarAoCarrinho();

    });

When('retorno para o catálogo',async function(){

        await ProductDetailsPage.voltarParaProdutos();

    });

When('acesso o carrinho de compras',async function(){

        await ProductsPage.acessarCarrinho();

    });

Then('devo visualizar o produto no carrinho {string}',async function(nomeProduto){
        const preco = this.produtosSelecionados[nomeProduto];

        await CartPage.validarProduto(nomeProduto,preco);
    });

When('avanço para o checkout',async function(){

        await CartPage.acessarCheckout();

    });

When('preencho os dados do cliente', async function(){
    await CheckoutInformationPage.preencherDados();
    await CheckoutInformationPage.continuar();
});

Then('devo visualizar o produto no resumo {string}',async function(produto){


        const preco = this.produtosSelecionados[produto];


        await CheckoutOverviewPage.validarProdutoNoResumo(produto,preco);


    });

Then('devo visualizar o valor total da compra',async function(){
        const precos = Object.values(this.produtosSelecionados)
            .map(preco => parseFloat(preco.replace('$', '')));

        const total = precos.reduce((soma, valor) => soma + valor, 0);
        const totalFormatado = total.toFixed(2);

        await CheckoutOverviewPage.validarValorTotal(totalFormatado);
    }
);


Then('devo visualizar as informações de pagamento',async function(){

        await CheckoutOverviewPage.validarInformacoesPagamento();

    });

Then('devo visualizar as informações de entrega',async function(){

        await CheckoutOverviewPage.validarInformacoesEntrega();

    });


When('finalizo a compra',async function(){

        await CheckoutOverviewPage.finalizarCompra();

    });

Then('devo visualizar a confirmação da compra',async function(){

        await CheckoutCompletePage.validarCompraFinalizada();

    });
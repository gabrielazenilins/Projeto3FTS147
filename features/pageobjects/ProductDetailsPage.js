class ProductDetailsPage {


    get botaoAdicionarCarrinho() {

        return $('~test-ADD TO CART');

    }

    get botaoVoltarProdutos() {

        return $('~test-BACK TO PRODUCTS');

    }

    produto(nomeProduto) {

        return $(
            `android=new UiSelector().text("${nomeProduto}")`);

    }

    preco(valorProduto) {

        return $(
            `android=new UiSelector().text("${valorProduto}")`);
        }

    async validarNomeProduto(nomeProduto) {

        const nome = this.produto(nomeProduto);

        await nome.waitForDisplayed({timeout: 10000});

        await expect(nome).toBeDisplayed();

    }

    async validarPrecoProduto(valorProduto) {


        const preco = this.preco(valorProduto);

        await preco.waitForDisplayed({timeout: 10000});

        await expect(preco).toBeDisplayed();

    }

    async validarProduto(nomeProduto, valorProduto) {

        await this.validarNomeProduto(nomeProduto);

        await this.validarPrecoProduto(valorProduto);

    }

    async adicionarAoCarrinho() {

        await this.rolarTela();

        await this.botaoAdicionarCarrinho.waitForDisplayed({timeout: 10000});

        await this.botaoAdicionarCarrinho.click();

    }

    async voltarParaProdutos() {

        await this.botaoVoltarProdutos.waitForDisplayed({timeout: 10000});

        await this.botaoVoltarProdutos.click();

    }

    async rolarTela() {


        await browser
            .action('pointer')
            .move({
                duration: 0,
                x: 511,
                y: 1972
            })
            .down({
                button: 0
            })
            .move({
                duration: 1000,
                x: 539,
                y: 875
            })
            .up({
                button: 0
            })
            .perform();

    }

}

module.exports = new ProductDetailsPage();
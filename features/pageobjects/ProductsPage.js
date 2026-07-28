
class ProductsPage {


    constructor() {

    this.produtos = {

     "Sauce Labs Backpack": 6,

     "Sauce Labs Bike Light": 7,

     "Sauce Labs Bolt T-Shirt": 8,

      "Sauce Labs Fleece Jacket": 9

        };

    }

    get tituloProdutos() {

        return $('android=new UiSelector().text("PRODUCTS")');

    }

    get carrinho() {

        return $('~test-Cart');

    }

    async validarTelaProdutos() {


        await this.tituloProdutos.waitForDisplayed();


        await (this.tituloProdutos).toBeDisplayed();


    }

    async selecionarProduto(nomeProduto) {


        const instance = this.produtos[nomeProduto];


        if (instance === undefined) {

            throw new Error(
                `Produto não encontrado no catálogo: ${nomeProduto}`
            );

        }

        const imagemProduto = await $(
            `android=new UiSelector().className("android.widget.ImageView").instance(${instance})`
        );
        await imagemProduto.waitForDisplayed();

        await imagemProduto.click();

    }

    async acessarCarrinho() {
        await this.carrinho.waitForDisplayed();

        await this.carrinho.click();

    }

    async retornarParaCatalogo() {

        const botaoVoltar = await $('~test-BACK TO PRODUCTS');
        await botaoVoltar.waitForDisplayed();
        await botaoVoltar.click();

    }
}


module.exports = new ProductsPage();
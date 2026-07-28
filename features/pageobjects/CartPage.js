class CartPage {


    get tituloCarrinho(){

        return $('android=new UiSelector().text("YOUR CART")');

    }



    get checkoutButton(){

        return $('~test-CHECKOUT');

    }



    produto(nomeProduto){

        return $(
            `android=new UiSelector().text("${nomeProduto}")`
        );

    }



    preco(valor){

        return $(
            `android=new UiSelector().text("${valor}")`
        );

    }





    async validarProduto(nomeProduto,valor){


        const produto =
            this.produto(nomeProduto);


        const preco =
            this.preco(valor);


        await produto.waitForDisplayed({timeout:10000});


        await expect(produto).toBeDisplayed();


        await preco.waitForDisplayed({timeout:10000});


        await expect(preco).toBeDisplayed();

    }


    async acessarCheckout(){

         await browser
        .action('pointer')
        .move({ duration: 0, x: 540, y: 1900 })
        .down({ button: 0 })
        .move({ duration: 1000, x: 540, y: 800 })
        .up({ button: 0 })
        .perform();

        await this.checkoutButton.waitForDisplayed({timeout:10000});

        await this.checkoutButton.click();


    }}


module.exports = new CartPage();
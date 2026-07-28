class CheckoutCompletePage {



    get tituloSucesso(){

        return $('android=new UiSelector().text("THANK YOU FOR YOU ORDER")');

    }

    get mensagemSucesso(){

        return $('android=new UiSelector().text("Your order has been dispatched, and will arrive just as fast as the pony can get there!")');

    }


    async validarCompraFinalizada(){


        await this.tituloSucesso.waitForDisplayed();


        await expect(this.tituloSucesso).toBeDisplayed();

        await this.mensagemSucesso.waitForDisplayed();

        await expect(this.mensagemSucesso).toBeDisplayed();

    }

}


module.exports = new CheckoutCompletePage();
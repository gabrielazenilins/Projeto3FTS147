
class CheckoutOverviewPage {

    produto(nome){

        return $(
            `android=new UiSelector().text("${nome}")` );

    }


    preco(valor){

        return $(
            `android=new UiSelector().text("${valor}")` );

    }


    get pagamento(){

        return $('android=new UiSelector().text("Payment Information:")');

    }

    get entrega(){

        return $('android=new UiSelector().text("Shipping Information:")');

    }

    get finish(){

        return $('~test-FINISH');

    }

    async validarProdutoNoResumo(nome,valor){

        const produto =
            await this.produto(nome);

        const preco =
            await this.preco(valor);

        await produto.waitForDisplayed();

        await expect(produto).toBeDisplayed();
        await preco.waitForDisplayed();

        await expect(preco).toBeDisplayed();
    }

    get itemTotal(){
    return $('android=new UiSelector().textContains("Item total")');
}

    async obterValorItemTotal(){
    await this.itemTotal.waitForDisplayed({ timeout: 10000 });
    const texto = await this.itemTotal.getText();
    return texto.split('$')[1].trim();
}

    async validarValorTotal(valorEsperado){
    const valorTela = await this.obterValorItemTotal();
    await expect(valorTela).toEqual(valorEsperado);
}

    async validarInformacoesPagamento(){
        await this.pagamento.waitForDisplayed();

        await expect(this.pagamento).toBeDisplayed();


    }

    async validarInformacoesEntrega(){


        await browser
        .action('pointer')
        .move({
            duration:0,
            x:600,
            y:1900
        })
        .down({
            button:0
        })
        .move({
            duration:1000,
            x:600,
            y:800
        })
        .up({
            button:0
        })
        .perform();

        await expect(await $('android=new UiSelector().text("FREE PONY EXPRESS DELIVERY!")')).toBeDisplayed();

    }

    async finalizarCompra(){

        await this.finish.waitForDisplayed();

        await this.finish.click();

    }
}


module.exports = new CheckoutOverviewPage();
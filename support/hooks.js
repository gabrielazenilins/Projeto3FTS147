const {Before,After} = require('@wdio/cucumber-framework');



Before(async function () {
    await browser.reloadSession();
    this.produtosSelecionados = {};
});



After(async function(){

    this.produtosSelecionados = {};

});
class CheckoutInformationPage {


    get firstName(){

        return $('~test-First Name');

    }


    get lastName(){

        return $('~test-Last Name');

    }


    get zipCode(){

        return $('~test-Zip/Postal Code');

    }


    get continueButton(){

        return $('~test-CONTINUE');

    }



    async preencherDados(nome = 'Jane', sobrenome = 'Doe', cep = '85813440'){
    await this.firstName.waitForDisplayed();
    await this.firstName.setValue(nome);
    await this.lastName.waitForDisplayed();
    await this.lastName.setValue(sobrenome);
    await this.zipCode.waitForDisplayed();
    await this.zipCode.setValue(cep);
}

    async continuar(){

        await this.continueButton.waitForDisplayed();

        await this.continueButton.click();

    }

}


module.exports = new CheckoutInformationPage();
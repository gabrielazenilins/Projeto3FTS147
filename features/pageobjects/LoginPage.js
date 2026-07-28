class LoginPage {


    get username(){

        return $('~test-Username');

    }

    get password(){

        return $('~test-Password');

    }

    get loginButton(){

        return $('~test-LOGIN');

    }

    async validarTelaLogin(){

        await this.username.waitForDisplayed();

    }


    async realizarLogin(usuario, senha){


        await this.username.setValue(usuario);

        await this.password.setValue(senha);

        await this.loginButton.click();

    }
}


module.exports = new LoginPage();
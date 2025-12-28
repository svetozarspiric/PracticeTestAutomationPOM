export default class LoginPage {

get userNameField() {
    return cy.get('#username')
}

get passwordField() {
    return cy.get('#password')
}

get submitButton() {
    return cy.get('#submit')
}

//---------------------------------------

inputUsername(username) {
    this.userNameField.clear().type(username)
}

inputPassword(password) {
    this.passwordField.clear().type(password)
}

clickOnSubmitButton() {
    this.submitButton.click()
}

}
export default class PracticePage {

get testLoginPageButton() {
    return cy.contains('Test Login Page')
}

//-------------------------------------

clickOnTestLoginPageButton() {
    this.testLoginPageButton.click()
}


}
export default class HomePage {

get practiceButton() {
    return cy.contains('Practice')
}

//-----------------------------

clickOnPractice() {
    this.practiceButton.click()
}


}
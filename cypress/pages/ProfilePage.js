export default class ProfilePage {

get logoutButton() {
    return cy.contains('Log out')
}

//-----------------------------

clickOnLogoutButton() {
    this.logoutButton.click()
}


}
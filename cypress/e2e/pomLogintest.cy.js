/// <reference types = "Cypress" />
import { url, validUsername, validPassword, loggedInUrl } from '../../../config'
import HomePage from '../../pages/HomePage'
import PracticePage from '../../pages/PracticePage'
import LoginPage from '../../pages/LoginPage'
import ProfilePage from '../../pages/ProfilePage'

const homePage = new HomePage()
const practicePage = new PracticePage()
const loginPage = new LoginPage()
const profilePage = new ProfilePage()

describe('Login functionality', () => {

    beforeEach('Page set up', () => {
        cy.visit(url)
    })

    it('User can log in', () => {
        homePage.clickOnPractice()
        practicePage.clickOnTestLoginPage()
        loginPage.inputUsername(validUsername)
        loginPage.inputPassword(validPassword)
        loginPage.clickOnSubmitButton()
        profilePage.logOutButton.should('be.visible')
        cy.url('eq', loggedInUrl)
    })

    it('User can log out', () => {
        homePage.clickOnPractice()
        practicePage.clickOnTestLoginPage()
        loginPage.inputUsername(validUsername)
        loginPage.inputPassword(validPassword)
        loginPage.clickOnSubmitButton()
        profilePage.clickOnLogOutButton()
        loginPage.submitButton.should('be.visible')
        cy.get('.post-content').should('not.exist')
    })

    it('User cannot log in with invalid username', () => {
        homePage.clickOnPractice()
        practicePage.clickOnTestLoginPage()
        loginPage.inputUsername("non student")
        loginPage.inputPassword(validPassword)
        loginPage.clickOnSubmitButton()
        cy.get('.post-content').should('not.exist')
        loginPage.error.should('be.visible').and('contain.text', 'Your username is invalid!')
    })

    it('User cannot log in with invalid password', () => {
        homePage.clickOnPractice()
        practicePage.clickOnTestLoginPage()
        loginPage.inputUsername(validUsername)
        loginPage.inputPassword("password123")
        loginPage.clickOnSubmitButton()
        cy.get('.post-content').should('not.exist')
        loginPage.error.should('be.visible').and('contain.text', 'Your password is invalid!')
    })

})
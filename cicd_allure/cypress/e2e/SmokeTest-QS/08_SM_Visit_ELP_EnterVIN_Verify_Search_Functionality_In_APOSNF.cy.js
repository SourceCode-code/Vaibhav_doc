/// <reference types="cypress" />
import { navigation } from "../Pageobjects/navigationPage";
import { globalSearch } from "../Pageobjects/Globalsearch";
import data from '../../fixtures/SmokeTest_QS.json';
const { decrypt } = require('../cryptoUtils');

describe("SmokeTest_QS", () => {

    before(function () {
    });

    beforeEach(function () {
        cy.restoreLocalStorage();
    });
    afterEach(() => {
        cy.saveLocalStorage();
    });

    it('08_SM_Visit_ELP_EnterVIN_Verify_Search_Functionality_In_APOSNF', () => {
        const username = decrypt(Cypress.env('GRP_USERNAME'));
        const password = decrypt(Cypress.env('GRP_PASSWORD'));
        navigation.navigateToBaseUrl();
        cy.GRPLogin(username, password);
        cy.GRP_Context(data.tests[0].Grpcontext);
        navigation.goToApplication(data.tests[0].GrpEnv);
        cy.reload();
        // visit vehicle identification and write in the VIN 
        navigation.clickBtnOnHeader();
        //Type VIN number 
        navigation.writeFinAndClickSendButton(data.tests[8].VIN);
        // click "Ok" button on appearing message box
        navigation.clickMessageBoxOkButton();
        // click "Ok" button on "Vehicle identification" window
        navigation.clickOKButton();
        cy.reload();
       //click on APOS_NF icon From Infomedia
        navigation.openAposNfWindow();
        cy.wait(5000)
        //verify waiting-spinner should not exist
        globalSearch.WaitForDisappearWaitingSpinner();
        cy.wait(2000)
        //get search result by click on Enter Key
        globalSearch.SearchbyClickonIcon(data.tests[8].searchtext);
        cy.wait(10000)
        //verify search results count
        globalSearch.searchResultsCount(data.tests[8].SearchresultsCount)
        //verify length for Search Results main row (Main group and Reapir group )
        globalSearch.verifyLengthForSeacrhResultsMainRows(data.tests[8].Lengthofsearchresultsmainrow);
        //verify search results main rows text(Main group and Reapir group )
        globalSearch.verifyTextForSeacrhResultsMainRows(0, data.tests[8].Firstrowsearchresulttext);
        globalSearch.verifyTextForSeacrhResultsMainRows(1, data.tests[8].Secondrowsearchresulttext);
        globalSearch.verifyTextForSeacrhResultsMainRows(2, data.tests[8].Thirdrowsearchresulttext);
        //verify length for Search Results sub rows (Base-Nr, Base-Nr Description)
        globalSearch.verifyLengthForSeacrhResultsSubRows(data.tests[8].Lengthofsearchresultssubrow);
        //verify search results sub rows text (Base-Nr, Base-Nr Description)
        globalSearch.verifyTextForSeacrhResultsSubRows(0, data.tests[8].Firstsubrowsearchresulttext);
        globalSearch.verifyTextForSeacrhResultsSubRows(1, data.tests[8].Secondsubrowsearchresulttext);
        globalSearch.verifyTextForSeacrhResultsSubRows(2, data.tests[8].Thirdsubrowsearchresulttext);
    });
})
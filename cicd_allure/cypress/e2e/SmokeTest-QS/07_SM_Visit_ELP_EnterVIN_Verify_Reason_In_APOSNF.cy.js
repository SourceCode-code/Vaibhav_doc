/// <reference types="cypress" />
import { navigation } from "../Pageobjects/navigationPage";
import { maingroup } from "../Pageobjects/Maingroup";
import { repairgroup } from "../Pageobjects/Repairgroup";
import { baseno } from "../Pageobjects/Baseno";
import { labouroperation } from "../Pageobjects/Labouroperation";
import { shoppingcart } from "../Pageobjects/Shoppingcart";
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

    it('07_SM_Visit_ELP_EnterWIN_Verify_Reason_In_APOSNF.cy', () => {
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
        navigation.writeFinAndClickSendButton(data.tests[7].VIN);
        // click "Ok" button on appearing message box
        navigation.clickMessageBoxOkButton();
        // click "Ok" button on "Vehicle identification" window
        navigation.clickOKButton();
        cy.reload();
        //click on APOS_NF icon From Infomedia
        navigation.openAposNfWindow();
        cy.wait(3000);
        //Select Maingroup
        maingroup.selectMaingroup(data.tests[7].Maingroup);
        //Select Repair group
        repairgroup.selectRepairgroup(data.tests[7].Repairgroup);
        //Select Base-No description
        baseno.selectBaseNoDescription(data.tests[7].BasenoDescription);
        //Add LO into shopping cart
        labouroperation.addLOIntoShoppingcartQS(1);
        //Add LO into shopping cart
        labouroperation.addLOIntoShoppingcartQS(1);
        //Navigate to shopping cart page
        labouroperation.navigateToShoppingcart();
        // de select the Calculate Associated Operations check box
        shoppingcart.uncheckCalculateAssociatedOperations();
        //  verify the reason selected image property
        shoppingcart.verifySelectedReasonOptionIcon(0, data.tests[7].selectedimageproperty);
        // verify the reason  options length and its Texts
        shoppingcart.verifyReasonOptiosText(1, data.tests[7].reasonOptionslist.length, data.tests[7].reasonOptionslist);

    });
})
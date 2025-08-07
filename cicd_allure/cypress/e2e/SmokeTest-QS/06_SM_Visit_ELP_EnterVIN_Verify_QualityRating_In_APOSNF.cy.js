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

    it('06_SM_Visit_ELP_EnterVIN_Verify_QualityRating_In_APOSNF', () => {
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
        navigation.writeFinAndClickSendButton(data.tests[6].VIN);
        // click "Ok" button on appearing message box
        navigation.clickMessageBoxOkButton();
        // click "Ok" button on "Vehicle identification" window
        navigation.clickOKButton();
        cy.reload();
         //click on APOS_NF icon From Infomedia
        navigation.openAposNfWindow();
        cy.wait(3000);
        // select main group 
        maingroup.selectMaingroup(data.tests[6].Maingroup);
        //Select Repair group
        repairgroup.selectRepairgroup(data.tests[6].Repairgroup);
        //Select Base-No description
        baseno.selectBaseNoDescription(data.tests[6].BasenoDescription);
        cy.wait(5000);
        //Add LO into shopping cart
        labouroperation.addLOIntoShoppingcartQS(1);
        //Navigate to shopping cart page
        labouroperation.navigateToShoppingcart();
        // Select  quality drop down any option
        shoppingcart.qualSelection(0, 4);
         // verify the  quality dropdown options in quality field is selected
         shoppingcart.verifyQualSelection(0, 5);
    });
})
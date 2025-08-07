/// <reference types="cypress" />
import { navigation } from "../Pageobjects/navigationPage";
import { maingroup } from "../Pageobjects/Maingroup";
import { repairgroup } from "../Pageobjects/Repairgroup";
import { baseno } from "../Pageobjects/Baseno";
import { breadcrumb } from "../Pageobjects/Breadcrumbs";
import { labouroperation } from "../Pageobjects/Labouroperation";
import { shoppingcart } from "../Pageobjects/Shoppingcart";
import data from '../../fixtures/SmokeTest_QS.json';
const { decrypt } = require('../cryptoUtils');
let appCrumbRepair = "app-crumb-repair-group>div.breadcrumb";
describe("SmokeTest_QS", () => {
    before(function () {
    });

    beforeEach(function () {
        cy.restoreLocalStorage();
    });
    afterEach(() => {
        cy.saveLocalStorage();
    });

    it('03_SM_Visit_ELP_EnterVIN_Verify_JumpbackFunctionality_In_APOSNF', () => {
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
        navigation.writeFinAndClickSendButton(data.tests[3].VIN);
        // click "Ok" button on appearing message box
        navigation.clickMessageBoxOkButton();
         // click "Ok" button on "Vehicle selection" window
        navigation.clickOKButton();
        cy.reload();
        //click on APOS_NF icon From Infomedia
        navigation.openAposNfWindow();
        cy.wait(5000);
        //Select Main group
        maingroup.selectMaingroup(data.tests[3].Maingroup);
        //  Select Repair group
        repairgroup.selectRepairgroup(data.tests[3].Repairgroup);
        //Select Base-No description
        baseno.selectBaseNoDescription(data.tests[3].BasenoDescription);
        cy.wait(5000);
        //Add LO into shopping cart
        labouroperation.addLOIntoShoppingcartQS(1);
        //Navigate to shopping cart page
        labouroperation.navigateToShoppingcart();
        //Jump to origin labour operation in catalogue
        shoppingcart.jumpToOriginLabourOperationInCatalogue(0);
        //verify selected breadcrumb options for Repairgroup
        breadcrumb.verifyElementIsSelected(appCrumbRepair, data.tests[3].Repairgroup);
    });
})
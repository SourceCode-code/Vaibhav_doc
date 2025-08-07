/// <reference types="cypress" />
import { navigation } from "../Pageobjects/navigationPage";
import { maingroup } from "../Pageobjects/Maingroup";
import { repairgroup } from "../Pageobjects/Repairgroup";
import { baseno } from "../Pageobjects/Baseno";
const { decrypt } = require('../cryptoUtils');
import data from '../../fixtures/SmokeTest_QS.json';

describe("SmokeTest_QS", () => {
    before(function () {
    });

    beforeEach(function () {
        cy.restoreLocalStorage();
    });

    afterEach(() => {
        cy.saveLocalStorage();
    });

    it('04_SM_Visit_ELP_EnterVIN_Verify_ImageContent_In_APOSNF', () => {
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
        navigation.writeFinAndClickSendButton(data.tests[4].VIN);
        // click "Ok" button on appearing message box
        navigation.clickMessageBoxOkButton();
         // click "Ok" button on "Vehicle selection" window
        navigation.clickOKButton();
        cy.reload();
        //click on APOS_NF icon From Infomedia
        navigation.openAposNfWindow();
        cy.wait(3000);
        //Select Main group
        maingroup.selectMaingroup(data.tests[4].Maingroup);
        //  Select Repair group
        repairgroup.selectRepairgroup(data.tests[4].Repairgroup);
        cy.wait(5000);
        // Verify Image content like zoomin ,zoomout,reset icon working
        baseno.checkImageContent();
    });
})
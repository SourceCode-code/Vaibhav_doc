// /// <reference types="cypress" />
// import { navigation } from "../Pageobjects/navigationPage";
// // import { repairgroup } from "../Pageobjects/Repairgroup";
// // import { baseno } from "../Pageobjects/Baseno";
// // import { maingroup } from "../Pageobjects/Maingroup";
// // import { labouroperation } from "../Pageobjects/Labouroperation";
// // import { shoppingcart } from "../Pageobjects/Shoppingcart";
// //import data from '../../fixtures/SmokeTest_QS.json';
// const { decrypt } = require('../cryptoUtils');

// describe("SmokeTest_QS", () => {
//     before(function () {
//     });
//     beforeEach(function () {
//         cy.restoreLocalStorage();
//     });
//     afterEach(() => {
//         cy.saveLocalStorage();
//     });

//     it('01_SM_Visit_ELP_EnterVIN_AddLO_In_APOSNF_Save', () => {
//         const username = decrypt(Cypress.env('GRP_USERNAME'));
//         const password = decrypt(Cypress.env('GRP_PASSWORD'));
//         navigation.navigateToBaseUrl();
//         cy.GRPLogin(username, password);
//         cy.GRP_Context('DEU08750V - Testautohaus Konzern After Sales 2');
//         navigation.goToApplication('ElsaPro QS1 (GSA)');
//         cy.reload();
//         // Click vehicle identification and write in the VIN 
//         navigation.clickBtnOnHeader();
//         //Type VIN number 
//         navigation.writeFinAndClickSendButton('WVWZZZ3HZHE703269');
//         // click "Ok" button on appearing message box
//         navigation.clickMessageBoxOkButton();
//         // click "Ok" button on "Vehicle selection" window
//         navigation.clickOKButton();
//         cy.wait(5000)
//         cy.reload();
//         //click on APOS_NF icon From Infomedia
//         navigation.openAposNfWindow();
//         cy.wait(5000);
//         //Select Main group
//         // maingroup.selectMaingroup(data.tests[0].Maingroup);
//         // //Select Repair group
//         // repairgroup.selectRepairgroup(data.tests[0].Repairgroup);
//         // //Select Base-No description
//         // baseno.selectBaseNoDescription(data.tests[0].BasenoDescription);
//         // cy.wait(5000);
//         // //Add LO into shopping cart
//         // labouroperation.addLOIntoShoppingcartQS(1);
//         // //Navigate to shopping cart page
//         // labouroperation.navigateToShoppingcart();
//         // //verify LO Data in shopping cart page ( LONO, CustServiceNo, )
//         // shoppingcart.verifyPredefinedLOData(0, data.tests[0].LONo, data.tests[0].CustServiceNo, data.tests[0].LODescription)
//         // //Click on save button and verify the msg
//         // shoppingcart.clickonSaveButtonQS();
//     });
// })


/// another program 

/// <reference types="cypress" />
import { navigation } from "../Pageobjects/navigationPage";
import { repairgroup } from "../Pageobjects/Repairgroup";
import { baseno } from "../Pageobjects/Baseno";
import { maingroup } from "../Pageobjects/Maingroup";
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

    it('01_SM_Visit_ELP_EnterVIN_AddLO_In_APOSNF_Save', () => {
        const username = decrypt(Cypress.env('GRP_USERNAME'));
        const password = decrypt(Cypress.env('GRP_PASSWORD'));
        navigation.navigateToBaseUrl();
        cy.GRPLogin(username, password);
        cy.GRP_Context(data.tests[0].Grpcontext);
        navigation.goToApplication(data.tests[0].GrpEnv);
        cy.reload();
        // Click vehicle identification and write in the VIN 
        navigation.clickBtnOnHeader();
        //Type VIN number 
        navigation.writeFinAndClickSendButton(data.tests[0].VIN);
        // click "Ok" button on appearing message box
        navigation.clickMessageBoxOkButton();
        // click "Ok" button on "Vehicle selection" window
        navigation.clickOKButton();
        cy.wait(5000)
        cy.reload();
        //click on APOS_NF icon From Infomedia
        navigation.openAposNfWindow();
        cy.wait(5000);
        //Select Main group
        maingroup.selectMaingroup(data.tests[0].Maingroup);
        //Select Repair group
        repairgroup.selectRepairgroup(data.tests[0].Repairgroup);
        //Select Base-No description
        baseno.selectBaseNoDescription(data.tests[0].BasenoDescription);
        cy.wait(5000);
        //Add LO into shopping cart
        labouroperation.addLOIntoShoppingcartQS(1);
        //Navigate to shopping cart page
        labouroperation.navigateToShoppingcart();
        //verify LO Data in shopping cart page ( LONO, CustServiceNo, )
        shoppingcart.verifyPredefinedLOData(0, data.tests[0].LONo, data.tests[0].CustServiceNo, data.tests[0].LODescription)
        //Click on save button and verify the msg
        shoppingcart.clickonSaveButtonQS();
    });
})
/// <reference types="cypress" />
import { navigation } from "../Pageobjects/navigationPage";
import { maingroup } from "../Pageobjects/Maingroup";
import { breadcrumb } from "../Pageobjects/Breadcrumbs";
import { repairgroup } from "../Pageobjects/Repairgroup";
import data from '../../fixtures/SmokeTest_QS.json';
const { decrypt } = require('../cryptoUtils');
let appCrumbMain = "app-crumb-main-group>div.breadcrumb";
let maingroupbreadcrumb = 'app-crumb-main-group';
describe("SmokeTest_QS", () => {

    before(function () {
    });

    beforeEach(function () {
        cy.restoreLocalStorage();
    });
    afterEach(() => {
        cy.saveLocalStorage();
    });

    it('02_SM_Visit_ELP_EnterVIN_VerifyMiangroupRepairgroup_In_APOSNF', () => {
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
        navigation.writeFinAndClickSendButton(data.tests[2].VIN);
        // click "Ok" button on appearing message box
        navigation.clickMessageBoxOkButton();
         // click "Ok" button on "Vehicle selection" window
        navigation.clickOKButton();
        cy.reload();
       //click on APOS_NF icon From Infomedia
        navigation.openAposNfWindow();
        cy.wait(3000)
        //verify maingroup id,Description,Image property 
        maingroup.readAllMaingroupIdDescriptionImage(data.tests[2].AllMaingroupDescription.length, data.tests[2].AllMaingroupDescription, data.tests[2].AllMaingroupImageproperty);
        //Select main group
        maingroup.selectMaingroup(data.tests[2].Maingroup);
        //verify maingroup item selected from breadcrumb list
        breadcrumb.verifyElementIsSelected(appCrumbMain, data.tests[2].Maingroup);
        //mouse over on selected Maingroup item breadcrumb
        breadcrumb.mouseoverMaingroupBreadcrumbAndSelect(data.tests[2].SelectMaingroup);
        //mouse left Maingroup item breadcrumb 
        breadcrumb.mouseLeftFromBreadcrumbElement(maingroupbreadcrumb);
        //verify user is navigated to corresponding repair group after Maingroup breadcrumb select
        repairgroup.verifyRepairgroupDescription(data.tests[2].Repairgroupbreadcrumblist.length, data.tests[2].Repairgroupbreadcrumblist);

    });
})
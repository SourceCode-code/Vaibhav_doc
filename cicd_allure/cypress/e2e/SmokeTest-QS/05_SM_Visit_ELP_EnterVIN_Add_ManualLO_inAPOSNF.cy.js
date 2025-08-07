/// <reference types="cypress" />
import { navigation } from "../Pageobjects/navigationPage";
import { maingroup } from "../Pageobjects/Maingroup";
import { repairgroup } from "../Pageobjects/Repairgroup";
import { baseno } from "../Pageobjects/Baseno";
import { shoppingcart } from "../Pageobjects/Shoppingcart";
import { labouroperation } from "../Pageobjects/Labouroperation";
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

    it('05_SM_Visit_ELP_EnterVIN_Add_ManualLO_inAPOSNF', () => {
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
        navigation.writeFinAndClickSendButton(data.tests[5].VIN);
        // click "Ok" button on appearing message box
        navigation.clickMessageBoxOkButton();
          // click "Ok" button on "Vehicle selection" window
        navigation.clickOKButton();
        cy.reload();
       //click on APOS_NF icon From Infomedia
        navigation.openAposNfWindow();
        cy.wait(5000);
        //select maingroup
        maingroup.selectMaingroup(data.tests[5].Maingroup);
        //select Repairgroup
        repairgroup.selectRepairgroup(data.tests[5].Repairgroup);
        //Select Base-No description
        baseno.selectBaseNoDescription(data.tests[5].BasenoDescription);
        cy.wait(2000);
        //cilck on manual LO button
        labouroperation.clickOnManualLOButton();
        //select  manualLOActivity by its ID
        labouroperation.manualLOActivity(data.tests[5].ManualLOActivityId);
        //provide Amount for Manual LO
        labouroperation.manualLOAmount(data.tests[5].ManualLOAmount);
        //provide Timeunit for Manual LO
        labouroperation.manualLOTimeUnit(data.tests[5].ManualLOTimeunit);
        //Select Warea option 
        labouroperation.manualLOWareaSelect(data.tests[5].ManualWareaoption);
        //Select Quality option
        labouroperation.manualLOQuallitySelect(data.tests[5].ManualQualityoption);
        //Add manual LO in to shopping cart
        labouroperation.addLOIntoShoppingcartQS(3);
        //Navigate to shopping cart page
        labouroperation.navigateToShoppingcart();
         //Verify Manual LO Data in Shopping cart page (LO,CustServiceNo,ManualLODescription, ManualLOActivityDescription,ManualLOAmount,ManualLOTimeunit)
         shoppingcart.VerifyManualLOData(0,data.tests[5].LONo,data.tests[5].CustServiceNo,data.tests[5].ManualLODescription,data.tests[5].ManualLOActivityDescription,data.tests[5].ManualLOAmount,data.tests[5].ManualLOTimeunit);

    });
})
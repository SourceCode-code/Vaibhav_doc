/// <reference types="cypress" />
import { maingroup } from "../Pageobjects/Maingroup";
import { repairgroup } from "../Pageobjects/Repairgroup";
import { baseno } from "../Pageobjects/Baseno";
import { breadcrumb } from "../Pageobjects/Breadcrumbs";
import { labouroperation } from "../Pageobjects/Labouroperation";
import { shoppingcart } from "../Pageobjects/Shoppingcart";
import { globalSearch } from "../Pageobjects/Globalsearch";
import data from '../../fixtures/SmokeTest_Vangaurd _ID3.json';

let appCrumbMain = "app-crumb-main-group>div.breadcrumb";
let appCrumbRepair = "app-crumb-repair-group>div.breadcrumb";
let appCrumbRBaseno = "app-crumb-base-number-group>div.breadcrumb";
let maingroupbreadcrumb = 'app-crumb-main-group';
describe("Vanguard- APOSNF Test Env", { testIsolation: false }, () => {

    before(function () {
        //cy.ClearSession();
    });
    beforeEach(function () {
        cy.CookiesPreserve();
        cy.restoreLocalStorage();

    });
    afterEach(() => {
        cy.saveLocalStorage();
    });

    it('STC-1 | Add Manual Labour Operation', () => {

        //navigate to ID3
        maingroup.navigateIdThree();
        //Select Main group
        maingroup.selectMaingroup(data.tests[0].Maingroup);
        //  Select Repair group
        repairgroup.selectRepairgroup(data.tests[0].Repairgroup);
        // Verify Image content
        baseno.checkImageContent();
        //Select Base-No description
        baseno.selectBaseNoDescription(data.tests[0].BasenoDescription);
        //cilck on manual LO button
        labouroperation.clickOnManualLOButton();
        //select  manualLOActivity by its ID
        labouroperation.manualLOActivity(data.tests[0].ManualLOActivityId);
        //provide Amount for Manual LO
        labouroperation.manualLOAmount(data.tests[0].ManualLOAmount);
        //provide Timeunit for Manual LO
        labouroperation.manualLOTimeUnit(data.tests[0].ManualLOTimeunit);
        //Select Warea option
        labouroperation.manualLOWareaSelect(data.tests[0].ManualWareaoption);
        //Select Quality option
        labouroperation.manualLOQuallitySelect(data.tests[0].ManualQualityoption);
        cy.wait(5000)
        //Add manual LO in to shopping cart
        labouroperation.addLOIntoShoppingcart(1);
        //Navigate to shopping cart page
        labouroperation.navigateToShoppingcart();
    });

    it('STC-2 | Add Labour Operation', () => {

        //navigate to T-Roc
        maingroup.navigateIdThree();
        //Select Main group
        maingroup.selectMaingroup(data.tests[1].Maingroup);
        //  Select Repair group
        repairgroup.selectRepairgroup(data.tests[1].Repairgroup);
        // Verify Image content
        baseno.checkImageContent();
        //Select Base-No description
        baseno.selectBaseNoDescription(data.tests[1].BasenoDescription);
        //Add manual LO in to shopping cart
        labouroperation.addLOIntoShoppingcart(1);
        //Navigate to shopping cart page
        labouroperation.navigateToShoppingcart();


    });
    it('STC-3 | verify image content', () => {

        //navigate to T-Roc
        maingroup.navigateIdThree();
        //Select Main group
        maingroup.selectMaingroup(data.tests[2].Maingroup);
        //  Select Repair group
        repairgroup.selectRepairgroup(data.tests[2].Repairgroup);
        //Verify image and its hotspot
        baseno.checkImageContent();

    });
    it('STC-4 | Test Search functionality', () => {

        //navigate to T-Roc
        maingroup.navigateIdThree();
        //typre to search box
        globalSearch.searchByEnterKey(data.tests[3].searchText);
        //click on search result
        cy.wait(5000)
        globalSearch.clickOnBasenoOfSearchResult(data.tests[3].searchText);
        //verify names of basenumber and repair group
        breadcrumb.verifyElementIsSelected(appCrumbRepair, data.tests[3].clickText);
        breadcrumb.verifyElementIsSelected(appCrumbRBaseno, data.tests[3].searchText);
    });

    it('STC-5 | Test Jumpback functionality', () => {
        //navigate to T-Roc
        maingroup.navigateIdThree();
        //Select Main group
        maingroup.selectMaingroup(data.tests[4].Maingroup);
        //  Select Repair group
        repairgroup.selectRepairgroup(data.tests[4].Repairgroup);
        //Verify Image content
        baseno.checkImageContent();
        //Select Base-No description
        baseno.selectBaseNoDescription(data.tests[4].BasenoDescription);
        //Add LO into shopping cart
        labouroperation.addLOIntoShoppingcart(2);
        //Navigate to shopping cart page
        labouroperation.navigateToShoppingcart();
        //Jump to origin labour operation in catalogue
        shoppingcart.jumpToOriginLabourOperationInCatalogue(0);
        //verify names of basenumber and repair group
        breadcrumb.verifyElementIsSelected(appCrumbRepair, data.tests[4].Repairgroup);
        breadcrumb.verifyElementIsSelected(appCrumbRBaseno, data.tests[4].BasenoDescription);
    });

    it('STC-6 | Test Quality Rating functionality', () => {

        //navigate to T-Roc
        maingroup.navigateIdThree();
        // select main group 
        maingroup.selectMaingroup(data.tests[5].Maingroup);
        //Select Repair group
        repairgroup.selectRepairgroup(data.tests[5].Repairgroup);
        //Select Base-No description
        baseno.selectBaseNoDescription(data.tests[5].BasenoDescription);
        //Add LO into shopping cart
        labouroperation.addLOIntoShoppingcart(1);
        //Navigate to shopping cart page
        labouroperation.navigateToShoppingcart();
        // verify the quality drop down and select option
        shoppingcart.qualSelection(0, 4);

    });

    it('STC-7 | Test WorkArea functionality', () => {

        //navigate to T-Roc
        maingroup.navigateIdThree();
        //Select Main group
        maingroup.selectMaingroup(data.tests[6].Maingroup);
        //Select Repair group
        repairgroup.selectRepairgroup(data.tests[6].Repairgroup);
        //Verify Image content
        baseno.checkImageContent();
        //Select Base-No description
        baseno.selectBaseNoDescription(data.tests[6].BasenoDescription);
        //Add LO into shopping cart
        labouroperation.addLOIntoShoppingcart(1);
        //Navigate to shopping cart page
        labouroperation.navigateToShoppingcart();
        //Verify Work area options text after click event
        shoppingcart.VerifyWareaOptiosText(0, data.tests[6].WareaOptionslist.length, data.tests[6].WareaOptionslist);

    });

    it('STC-8 | Test Reason functionality', () => {

        //navigate to T-Roc
        maingroup.navigateIdThree();
        maingroup.selectMaingroup(data.tests[7].Maingroup);
        //Select Repair group
        repairgroup.selectRepairgroup(data.tests[7].Repairgroup);
        //Verify Image content
        baseno.checkImageContent();
        //Select Base-No description
        baseno.selectBaseNoDescription(data.tests[7].BasenoDescription);
        //Add LO into shopping cart
        labouroperation.addLOIntoShoppingcart(1);
        //Add LO into shopping cart
        labouroperation.addLOIntoShoppingcart(1);
        //Navigate to shopping cart page
        labouroperation.navigateToShoppingcart();
        // de select the Calculate Associated Operations check box
        shoppingcart.uncheckCalculateAssociatedOperations();
        //  verify the reason field image option
        shoppingcart.verifySelectedReasonOptionIcon(0, data.tests[7].selectedimageproperty);
        // verify the reason field options length and texts
        shoppingcart.verifyReasonOptiosText(1, data.tests[7].reasonOptionslist.length, data.tests[7].reasonOptionslist);

    });

    it('STC-9 | Test Maingroup and Repairgroup functionality', () => {

        //navigate to T-Roc
        maingroup.navigateIdThree();
        
        //verify maingroup
        maingroup.readAllMaingroupIdDescriptionImage(data.tests[8].AllMaingroupDescription.length, data.tests[8].AllMaingroupDescription, data.tests[8].AllMaingroupImageproperty);

        maingroup.selectMaingroup(data.tests[8].Maingroup);
        //verify maingroup item selected
        breadcrumb.verifyElementIsSelected(appCrumbMain, data.tests[8].Maingroup);
        //mouse over on selected Maingroup item
        breadcrumb.mouseoverMaingroupBreadcrumbAndSelect(data.tests[8].SelectMaingroup);
        //mouse left from selected element
        breadcrumb.mouseLeftFromBreadcrumbElement(maingroupbreadcrumb);
        //verify user is navigated to corresponding repair group
        repairgroup.verifyRepairgroupDescription(data.tests[8].Repairgroupbreadcrumblist.length, data.tests[8].Repairgroupbreadcrumblist);
   
    });
});
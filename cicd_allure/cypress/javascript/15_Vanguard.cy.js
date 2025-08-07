/// <reference types="cypress" />
import { maingroup } from "../e2e/Pageobjects/Maingroup";
import { repairgroup } from "../e2e/Pageobjects/Repairgroup";
import { baseno } from "../e2e/Pageobjects/Baseno";
import { labouroperation } from "../e2e/Pageobjects/Labouroperation";
import { shoppingcart } from "../e2e/Pageobjects/Shoppingcart";
import data from '../fixtures/15_TestDataArteon.json';

const fs = require('fs');
const path = require('path');

let LORow = 'div.datatable-row-center.datatable-row-group';
let LOrowShoppingcart = 'div.a-row.border-labour-operation';
let SubLORow = 'div.labour-operation-detail';



describe("Vanguard- APOSNF Test Env", { testIsolation: false }, () => {
    var loCount = 0;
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

    it('TC 141 | FAS-6964-AC5  | No sub labour operations -Service/maintenance-Maintenance-GFF-Guided functions', () => {
        cy.visit(data.tests[0].URL)
        // select main group 
        maingroup.selectMaingroup(data.tests[0].Maingroup);
        //Select Repair group
        repairgroup.selectRepairgroup(data.tests[0].Repairgroup);
        //Select Base-No description
        baseno.selectBaseNoDescription(data.tests[0].BasenoDescription);
        //expand LO
        labouroperation.expandSubLO(0);
        cy.contains('div', data.tests[0].NOSubLOMsg);
    })

    it('TC 142 | FAS-6964-AC5  | No sub labour operations -Service/maintenance-Maintenance-Spot repair', () => {
        cy.visit(data.tests[0].URL)
        // select main group 
        maingroup.selectMaingroup(data.tests[1].Maingroup);
        //Select Repair group
        repairgroup.selectRepairgroup(data.tests[1].Repairgroup);
        //Select Base-No description
        baseno.selectBaseNoDescription(data.tests[1].BasenoDescription);
        //expand LO
        labouroperation.expandSubLO(0);
        cy.contains('div', data.tests[1].NOSubLOMsg);
    })

    it('TC 143 | FAS-6964 |Catalog- Select LO- Shopping cart-Expand sublabour operations', () => {
        cy.visit(data.tests[0].URL)
        // select main group 
        maingroup.selectMaingroup(data.tests[2].Maingroup);
        //Select Repair group
        repairgroup.selectRepairgroup(data.tests[2].Repairgroup);
        //Select Base-No description
        baseno.selectBaseNoDescription(data.tests[2].BasenoDescription);
        // add LO in shopping cart
        labouroperation.addLOIntoShoppingcart(2);
        //navigate to shopping cart
        labouroperation.navigateToShoppingcart();
        //verify LO Data in shopping cart page
        shoppingcart.verifyPredefinedLOData(0, data.tests[2].LONo, data.tests[2].CustServiceNo, data.tests[2].LODescription);
        let started;
        cy.contains(LOrowShoppingcart, data.tests[2].LODescription).should('exist').and('be.visible').then(() => {
            started = +new Date();
        })
        labouroperation.expandSubLO(0);
        cy.contains(SubLORow, data.tests[2].SubLODescription).should('exist').and('be.visible').then(() => {
            const finished = +new Date();
            const elspsedtime = finished - started;
            cy.log(elspsedtime);
            expect(elspsedtime, 'laoding takes less then 2 second').to.be.lessThan(2000);
        })
    })

    it('TC 144 | FAS-6964 |Jumpback to origin labour operation in catalogue-Expand sub labour operations', () => {
        cy.visit(data.tests[0].URL)
        // select main group 
        maingroup.selectMaingroup(data.tests[3].Maingroup);
        //Select Repair group
        repairgroup.selectRepairgroup(data.tests[3].Repairgroup);
        //Select Base-No description
        baseno.selectBaseNoDescription(data.tests[3].BasenoDescription);
        // add LO in shopping cart
        labouroperation.addLOIntoShoppingcart(1);
        //navigate to shopping cart
        labouroperation.navigateToShoppingcart();
        //jumpTo Origin LabourOperation In Catalogue
        shoppingcart.jumpToOriginLabourOperationInCatalogue(0)
        cy.wait(3000);
        labouroperation.expandSubLO(0);
        let catlougestarted;
        cy.contains(LORow, data.tests[3].LODescription).should('exist').and('be.visible').then(() => {
            catlougestarted = +new Date();
        })
        cy.contains(SubLORow, data.tests[3].SubLODescription).should('exist').and('be.visible').then(() => {
            const catalougefinished = +new Date();
            const calatalougeelspsedtime = catalougefinished - catlougestarted;
            cy.log(calatalougeelspsedtime);
            expect(calatalougeelspsedtime, 'laoding takes less then 2 second').to.be.lessThan(4000);
        })


    })

    it('TC 145 | FAS-6964 |Catalog-Select LO-Shopping cart-Catalog-Expand sub labour operations', () => {
        cy.visit(data.tests[0].URL)
        // select main group 
        maingroup.selectMaingroup(data.tests[3].Maingroup);
        //Select Repair group
        repairgroup.selectRepairgroup(data.tests[3].Repairgroup);
        //Select Base-No description
        baseno.selectBaseNoDescription(data.tests[3].BasenoDescription);
        // add LO in shopping cart
        labouroperation.addLOIntoShoppingcart(1);
        //navigate to shopping cart
        labouroperation.navigateToShoppingcart();
        //jumpTo  main group page catalouge
        maingroup.jumpToCatalouge();
        // select main group 
        maingroup.selectMaingroup(data.tests[3].Maingroup);
        //Select Repair group
        repairgroup.selectRepairgroup(data.tests[3].Repairgroup);
        //Select Base-No description
        baseno.selectBaseNoDescription(data.tests[3].BasenoDescription);
        labouroperation.expandSubLO(0);
        let maincatlougestarted;
        cy.contains(LORow, data.tests[3].LODescription).should('exist').and('be.visible').then(() => {
            maincatlougestarted = +new Date();
        })
        cy.contains(SubLORow, data.tests[3].SubLODescription).should('exist').and('be.visible').then(() => {
            const maincatalougefinished = +new Date();
            const maincalatalougeelspsedtime = maincatalougefinished - maincatlougestarted;
            cy.log(maincalatalougeelspsedtime);
            expect(maincalatalougeelspsedtime, 'laoding takes less then 2 second').to.be.lessThan(4000);
        })


    })

    it('TC 146 | FAS-6964 |Catalog-Select LO-Shopping cart-Save-Catalog-Expand sub labour operations', () => {
        cy.visit(data.tests[0].URL)
        // select main group 
        maingroup.selectMaingroup(data.tests[3].Maingroup);
        //Select Repair group
        repairgroup.selectRepairgroup(data.tests[3].Repairgroup);
        //Select Base-No description
        baseno.selectBaseNoDescription(data.tests[3].BasenoDescription);
        // add LO in shopping cart
        labouroperation.addLOIntoShoppingcart(1);
        //navigate to shopping cart
        labouroperation.navigateToShoppingcart();
        shoppingcart.clickonSaveButton();

        let shoppingcartstarted;
        cy.contains(LOrowShoppingcart, data.tests[3].LODescription).should('exist').and('be.visible').then(() => {
            shoppingcartstarted = +new Date();
        })
        labouroperation.expandSubLO(0);
        cy.contains(SubLORow, data.tests[3].SubLODescription).should('exist').and('be.visible').then(() => {
            const shoppingcartfinished = +new Date();
            const shoppingcartelspsedtime = shoppingcartfinished - shoppingcartstarted;
            cy.log(shoppingcartelspsedtime);
            expect(shoppingcartelspsedtime, 'laoding takes less then 2 second').to.be.lessThan(2000);
        })


    })

    it.only('TC 174 | PDF functional', () => {

        var encodedata;
        //Visit Golf
        maingroup.navigateArteon();
        // cy.visit(data.tests[0].URL)

        //select main group
        maingroup.selectMaingroup('Service/maintenance');
        //select Repair group
        repairgroup.selectRepairgroup('Maintenance - additional work');
        //select Baseno desc
        baseno.selectBaseNoDescription('Battery');
        //Add LO into shopping cart
        labouroperation.addLOIntoShoppingcart(1);
        //Add LO into shopping cart
        labouroperation.addLOIntoShoppingcart(2);
        //navigate to shopping cart
        labouroperation.navigateToShoppingcart();
        cy.intercept('POST', 'https://api-aposnf-test.vwapps.run/api/api/shopping-cart').as('DownloadPDF')
        cy.get("button.download").contains('PDF').click({ force: true });
        cy.wait('@DownloadPDF').then((respdata) => {
            cy.log(respdata.response.body.data)
          const  encode = respdata.response.body.data.getShoppingCartReport.content;
          
            cy.log(encode)
            encodedata = encode;
            cy.writeFile('C:/Vanguard-POC/cypress/downloads/apsonfpdfdecodedata.txt', encode)


        })

        cy.readFile('C:/Vanguard-POC/cypress/downloads/apsonfpdfdecodedata.txt').then(filedata=>{
            function base64ToBinary(base64String) {
                return Buffer.from(base64String, 'base64');
            }
            const binaryData = base64ToBinary(filedata);
            cy.writeFile('C:/Vanguard-POC/cypress/downloads/apsonf.pdf', binaryData, { encoding: 'binary' });
        })


    });

});
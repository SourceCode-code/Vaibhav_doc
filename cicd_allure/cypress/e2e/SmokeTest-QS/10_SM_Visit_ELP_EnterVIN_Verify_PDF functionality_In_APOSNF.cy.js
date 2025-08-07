/// <reference types="cypress" />
import { navigation } from "../Pageobjects/navigationPage";
import { maingroup } from "../Pageobjects/Maingroup";
import { repairgroup } from "../Pageobjects/Repairgroup";
import { baseno } from "../Pageobjects/Baseno";
import { labouroperation } from "../Pageobjects/Labouroperation";
import data from '../../fixtures/SmokeTest_QS.json';
const { decrypt } = require('../cryptoUtils');
describe("SmokeTest_QS", () => {

    let pdfName = data.tests[10].pdfNamefile;
    let tabName = data.tests[10].tabNamecontent;

    before(function () {
    });

    beforeEach(function () {
        cy.restoreLocalStorage();
    });
    afterEach(() => {
        cy.saveLocalStorage();
    });

    it('10_SM_Visit_ELP_EnterVIN_Verify_PDF functionality_In_APOSNF', () => {
        const username = decrypt(Cypress.env('GRP_USERNAME'));
        const password = decrypt(Cypress.env('GRP_PASSWORD'));
        navigation.navigateToBaseUrl();
        cy.GRPLogin(username, password);
        cy.GRP_Context(data.tests[0].Grpcontext);
        navigation.goToApplication(data.tests[0].GrpEnv);
        var encodedata;
        cy.reload();
        // visit vehicle identification and write in the VIN
        navigation.clickBtnOnHeader();
        //Type VIN number 
        navigation.writeFinAndClickSendButton(data.tests[9].VIN);
        // click "Ok" button on appearing message box
        navigation.clickMessageBoxOkButton();
        // click "Ok" button on "Vehicle identification" window
        navigation.clickOKButton();
        cy.reload();
         //click on APOS_NF icon From Infomedia
        navigation.openAposNfWindow();
        cy.wait(3000);
        //select main group
        maingroup.selectMaingroup(data.tests[10].Maingroup);
        //select Repair group
        repairgroup.selectRepairgroup(data.tests[10].Repairgroup);
        //select Baseno desc
        baseno.selectBaseNoDescription(data.tests[10].BasenoDescription);
        //Add LO into shopping cart
        labouroperation.addLOIntoShoppingcartQS(1);
        //Add LO into shopping cart
        labouroperation.addLOIntoShoppingcartQS(2);
        //navigate to shopping cart page
        labouroperation.navigateToShoppingcart();
        //send API for PDF Responce
        cy.intercept('POST', 'https://api-aposnf-qs.vwapps.run/api/api/shopping-cart').as('DownloadPDF');
        //Click on PDF Button
        cy.get("button.download").contains('PDF').click({ force: true });

        //storing encrypted responce in sample text file
        cy.wait('@DownloadPDF').then((respdata) => {
            cy.log(respdata.response.body.data)
            const encode = respdata.response.body.data.getShoppingCartReport.content;
            cy.log(encode)
            encodedata = encode;
            cy.writeFile('C:/Vanguard-POC/cypress/downloads/apsonfpdfdecodedata.txt', encode)
        })

        //Use sample text file decryption and makeing new PDF
        cy.readFile('C:/Vanguard-POC/cypress/downloads/apsonfpdfdecodedata.txt').then(filedata => {
            function base64ToBinary(base64String) {
                return Buffer.from(base64String, 'base64');
            }
            const binaryData = base64ToBinary(filedata);
            cy.writeFile('C:/Vanguard-POC/cypress/downloads/apsonf.pdf', binaryData, { encoding: 'binary' });
        })
        //verify content of PDF --> include: "Teile"
        cy.task("readPdf", `cypress/downloads/${pdfName}.pdf`).should(
            "contain",
            tabName
        );

    });
})

import { search } from '../../Pageobjects/labour_Operation_search';
import { IdentityKitprelive } from '../../Pageobjects/IdentityKitPrelive';
import data from '../../../fixtures/1_SmokeTest_LOIS_ID3.json';

let accesstoken = '';
let filePath, sheetName;

beforeEach(() => {
  // Call create Access token
  const Token = IdentityKitprelive.createBaererAccessToken().access_token;
  cy.task('getAccesstoken').then((token) => {
    accesstoken = token;
  })
})



describe('TestSuite Name: call LOIS', () => {

  it('GETLO-BySearch-001340A7', () => {

    //Reading Data from Excel sheet
    filePath = 'cypress//e2e//testData//AposnfApiData.xlsx';
    sheetName = 'ID3';
    cy.task('readDataFromExcel', {
      filePath, sheetName
    }).then((rows) => {
      search.getLabourOperationsBySearch(
        Cypress.env("LOISPreliveEnv"),
        accesstoken,
        rows[4].language,
        rows[4].manufacturer,
        rows[4].modelCode,
        rows[4].engines,
        rows[4].transmissions,
        rows[4].labourOperationNumbers,
        rows[4].afterSalesNumber,
        rows[4].description)
      cy.get('@LOBySearch').then((response) => {

        //verify response status code
        expect(response.status).to.be.equal(200)
        //Print Response duration
        cy.log('Response.duration = ' + JSON.stringify(response.duration));

        //Verify response headers
        expect(response).to.include.keys("headers", "duration");
        expect(response.headers).to.have.property(
          "content-type",
          "application/json"
        );
        expect(response.headers).property("content-type").to.be.a("string");

        //verify response body key properties 
        //Verify response body- Data Types
        response.body.map((searchlist, index) => {
          expect(searchlist).to.have.property("id").to.be.a("string").not.to.be.empty;
          expect(searchlist).to.have.property("version").to.be.a("number").be.equal(data.tests[4].version);
          expect(searchlist).to.have.property("number").to.be.a("string").not.to.be.empty;
          expect(searchlist).to.have.property("afterSalesNumber").to.be.a("string").not.to.be.empty;
          expect(searchlist).to.have.property("plainDescription").to.be.a("string").not.to.be.empty;
        })

        //verify response body With key & value
        expect(response.body[0]).to.have.property("id", data.tests[4].id);
        expect(response.body[0]).to.have.property("version", data.tests[4].version);
        expect(response.body[0]).to.have.property("number", data.tests[4].number);
        expect(response.body[0]).to.have.property("afterSalesNumber", data.tests[4].afterSalesNumber);
        expect(response.body[0]).to.have.property("plainDescription", data.tests[4].plainDescription);


      })
    });
  })

});
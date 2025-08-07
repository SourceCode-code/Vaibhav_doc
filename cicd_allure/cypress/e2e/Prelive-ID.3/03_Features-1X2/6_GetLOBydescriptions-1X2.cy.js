
import { LODescription } from '../../Pageobjects/labour_Operation_description';
import { IdentityKitprelive } from '../../Pageobjects/IdentityKitPrelive';
import data from '../../../fixtures/ID3-Features-1X2.json';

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

  it('GETLO-Description-30442019-1X2', () => {

    //Reading Data from Excel sheet
    filePath = 'cypress//e2e//testData//AposnfApiData.xlsx';
    sheetName = 'ID3-Features-1X2';
    cy.task('readDataFromExcel', {
      filePath, sheetName
    }).then((rows) => {

      LODescription.getLOdescriptionWithFeatures(
        Cypress.env("LOISPreliveEnv"),
        accesstoken,
        rows[0].language,
        rows[0].manufacturer,
        rows[0].modelCode,
        rows[0].engines,
        rows[0].transmissions,
        rows[0].basenumbers,
        rows[0].labourOperationNumbers,
        rows[0].features, 0)

      cy.get('@LOdescriptionWithFeatures').then((response) => {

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
        expect(response.body).to.have.property("id").to.be.a("string").not.to.be.empty;
        expect(response.body).to.have.property("version").to.be.a("number").be.equal(data.tests[5].version);
        expect(response.body).to.have.property("descriptions").to.be.a("array").not.to.be.empty;
        //verify response body key properties and data type inside descriptions array
        response.body.descriptions.forEach((LODesc, index) => {
          expect(LODesc).to.have.property("description").to.be.a("string").not.to.be.empty;
          expect(LODesc).to.have.property("locale").to.be.a("string").not.to.be.empty;
        })


        // //verify response body With key & value
        // expect(response.body).to.have.property("id", data.tests[5].id);
        // expect(response.body).to.have.property("version", data.tests[5].version);
        // //verify for en-GB
        // expect(response.body.descriptions[30]).to.have.property("description", data.tests[5].descriptions[30].description);
        // expect(response.body.descriptions[30]).to.have.property("locale", data.tests[5].descriptions[30].locale);
        // //verify for de-DE
        // expect(response.body.descriptions[9]).to.have.property("description", data.tests[5].descriptions[9].description);
        // expect(response.body.descriptions[9]).to.have.property("locale", data.tests[5].descriptions[9].locale);




      })

    })

  });


})


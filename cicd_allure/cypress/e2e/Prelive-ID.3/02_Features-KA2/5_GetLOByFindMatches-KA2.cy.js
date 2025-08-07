
import { LOfindMatch } from '../../Pageobjects/labourOperations_findMatch';
import { IdentityKitprelive } from '../../Pageobjects/IdentityKitPrelive';
import data from '../../../fixtures/ID3-Features-KA2.json';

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

  it('GETLO--FindMatches-50559065-KA2', () => {

    //Reading Data from Excel sheet
    filePath = 'cypress//e2e//testData//AposnfApiData.xlsx';
    sheetName = 'ID3-Features-KA2';
    cy.task('readDataFromExcel', {
      filePath, sheetName
    }).then((rows) => {
      LOfindMatch.getLabourOperationsByFindMatchesWithFeatures(
        Cypress.env("LOISPreliveEnv"),
        accesstoken,
        rows[0].language,
        rows[0].manufacturer,
        rows[0].modelCode,
        rows[0].engines,
        rows[0].transmissions,
        rows[0].labourOperationNumbers,
        rows[0].features)

      cy.get('@FindMatchesLOWithFeatures').then((response) => {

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
        response.body.map((findmatcheslist, index) => {
          expect(findmatcheslist).to.have.property("id").to.be.a("string").not.to.be.empty;
          expect(findmatcheslist).to.have.property("version").to.be.a("number").be.equal(data.tests[4].version);
          expect(findmatcheslist).to.have.property("description").to.be.a("string").not.to.be.empty;
          //Verify for Deviations data type
          expect(findmatcheslist).to.have.property("deviation").to.be.a("object").not.to.be.empty;
          //Verify for engines data type
          expect(findmatcheslist).to.have.property("engines").to.be.a("array").not.to.be.empty;
          //Verify for  transmissions data type
          expect(findmatcheslist).to.have.property("transmissions").to.be.a("array").not.to.be.empty;
          //Verify for  features data type
          expect(findmatcheslist).to.have.property("features").to.be.a("array").to.be.empty;
          //Verify for  rearaxles data type
          expect(findmatcheslist).to.have.property("rearaxles").to.be.a("array").to.be.empty;
          //verify response body For Deviations  key properties and data type
          expect(findmatcheslist.deviation).to.have.property("SIDE").to.be.a("string");
          expect(findmatcheslist.deviation).to.have.property("INFO").to.be.a("string");
          expect(findmatcheslist.deviation).to.have.property("EIBO1").to.be.a("string");
          expect(findmatcheslist.deviation).to.have.property("ML").to.be.a("string");
          expect(findmatcheslist.deviation).to.have.property("EIBO2").to.be.a("string");

        })



        //verify response body With key & value
        expect(response.body[0]).to.have.property("id", data.tests[4].id);
        expect(response.body[0]).to.have.property("version", data.tests[4].version);
        expect(response.body[0]).to.have.property("description", data.tests[4].description);
        //verify all element value of engines array
        expect(response.body[0].engines).to.deep.equal(data.tests[4].engines)
        //iterate all engine array verify the length of character
        response.body[0].engines.forEach((engineelement, index) => {
          expect(engineelement.length).length.equal(4)
        })
        //verify all element value of transmissions array
        expect(response.body[0].transmissions).to.deep.equal(data.tests[4].transmissions)
        //iterate all transmissions array verify the length of character
        response.body[0].transmissions.forEach((transmissionlement, index) => {
          expect(transmissionlement.length).length.equal(3)
        })
        //verify all element value of features array
        expect(response.body[0].features).to.be.empty
        //verify all element value of rearaxles array
        expect(response.body[0].rearaxles).to.be.empty






      })

    })

  });


})



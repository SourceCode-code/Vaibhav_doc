
import { calculateTime } from '../../Pageobjects/calculateWorkTime';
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

  it('CalculateWorkTime-001340A7', () => {

    //Reading Data from Excel sheet
    filePath = 'cypress//e2e//testData//AposnfApiData.xlsx';
    sheetName = 'ID3';
    cy.task('readDataFromExcel', {
      filePath, sheetName
    }).then((rows) => {
      calculateTime.getCalculateWorkTimeForOneLO(
        Cypress.env("LOISPreliveEnv"),
        accesstoken,
        rows[3].language,
        rows[3].manufacturer,
        rows[3].modelCode,
        rows[3].engines,
        rows[3].transmissions,
        rows[3].basenumbers,
        rows[3].labourOperationNumbers, 0)
      cy.get('@GetcalculateWorkTimeWithOneLO').then((response) => {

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
        expect(response.body).to.have.property("workTime").to.be.a("number").be.equal(data.tests[3].workTime);
        expect(response.body).to.have.property("effectiveWorkTime").to.be.a("number").be.equal(data.tests[3].effectiveWorkTime);
        expect(response.body).to.have.property("labourOperations").to.be.a("array").not.to.be.empty;
        //verify response body labourOperations body key and Data Types
        response.body.labourOperations.forEach((calculateWorkTimearray, index) => {
          expect(calculateWorkTimearray).to.have.property("id").to.be.a("string").not.to.be.empty;
          expect(calculateWorkTimearray).to.have.property("version").to.be.a("number").be.equal(data.tests[3].labourOperations[0].version);
          expect(calculateWorkTimearray).to.have.property("workTime").to.be.a("number").be.equal(data.tests[3].labourOperations[0].workTime);
          expect(calculateWorkTimearray).to.have.property("effectiveWorkTime").to.be.a("number").be.equal(data.tests[3].labourOperations[0].effectiveWorkTime);
        })

        //verify response body With key & value
        expect(response.body).to.have.property("workTime", data.tests[3].workTime);
        expect(response.body).to.have.property("effectiveWorkTime", data.tests[3].effectiveWorkTime);
        //verify response body labourOperations key & value
        expect(response.body.labourOperations[0]).to.have.property("id", data.tests[3].labourOperations[0].id);
        expect(response.body.labourOperations[0]).to.have.property("version", data.tests[3].labourOperations[0].version);
        expect(response.body.labourOperations[0]).to.have.property("workTime", data.tests[3].labourOperations[0].workTime);
        expect(response.body.labourOperations[0]).to.have.property("effectiveWorkTime", data.tests[3].labourOperations[0].effectiveWorkTime);



      })
    });
  })

});
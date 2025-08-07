
import { LO } from '../../Pageobjects/labourOperations';
import { IdentityKitprelive } from '../../Pageobjects/IdentityKitPrelive';
import data from '../../../fixtures/LOIS_MultipleLO.json';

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

  it('GET-LabourOperation-40708055-60604019-80703017', () => {

    //Reading Data from Excel sheet
    filePath = 'cypress//e2e//testData//AposnfApiData.xlsx';
    sheetName = 'vCATID3';
    cy.task('readDataFromExcel', {
      filePath, sheetName
    }).then((rows) => {
      LO.getMultipleLabourOperationsByfeatures(
        Cypress.env("LOISPreliveEnv"),
        accesstoken,
        rows[3].language,
        rows[3].Brand,
        rows[3].ModelCode,
        rows[3].MKBGroup,
        rows[3].GKBGroup,
        rows[3].BaseNo,
        rows[4].BaseNo,
        rows[5].BaseNo,
        rows[3].LONo,
        rows[4].LONo,
        rows[5].LONo,
        rows[3].PRNumber
      )

      cy.get('@GetMultiLOWithfeatures').then((response) => {
        //verify response status code
        expect(response.status).to.be.equal(200)
        //Print Response duration
        cy.log('Response.duration = ' + JSON.stringify(response.duration));


        //verify complete LO array
        expect(response.body).to.deep.equal(data.tests[2].LoArray)

        //Verify response headers
        expect(response).to.include.keys("headers", "duration");
        expect(response.headers).to.have.property(
          "content-type",
          "application/json"
        );
        expect(response.headers).property("content-type").to.be.a("string");

        //verify response body all array  key properties 
        //Verify response body- Data Types
        response.body.forEach((LOlist, index) => {
          expect(LOlist).to.have.property("id").to.be.a("string").not.to.be.empty;
          expect(LOlist).to.have.property("version").to.be.a("number").be.equal(data.tests[2].LoArray[0].version);
          expect(LOlist).to.have.property("basenumberIdentifier").to.be.a("string").not.to.be.empty;
          expect(LOlist).to.have.property("activityIdentifier").to.be.a("string").not.to.be.empty;
          expect(LOlist).to.have.property("description").to.be.a("string").not.to.be.empty;
          expect(LOlist).to.have.property("deviations").to.be.a("object").not.to.be.empty;
          expect(LOlist).to.have.property("afterSalesNumber").to.be.a("string").not.to.be.empty;

          //verify response body For Deviations  key properties -Data Types
          expect(LOlist.deviations).to.have.property("SIDE").to.be.a("string");
          expect(LOlist.deviations).to.have.property("INFO").to.be.a("string");
          expect(LOlist.deviations).to.have.property("EIBO1").to.be.a("string");
          expect(LOlist.deviations).to.have.property("ML").to.be.a("string");
          expect(LOlist.deviations).to.have.property("EIBO2").to.be.a("string");
        })

        //verify response 1st body With key & value
        expect(response.body[0]).to.have.property("id", data.tests[2].LoArray[0].id);
        expect(response.body[0]).to.have.property("version", data.tests[2].LoArray[0].version);
        expect(response.body[0]).to.have.property("basenumberIdentifier", data.tests[2].LoArray[0].basenumberIdentifier);
        expect(response.body[0]).to.have.property("activityIdentifier", data.tests[2].LoArray[0].activityIdentifier);
        expect(response.body[0]).to.have.property("description", data.tests[2].LoArray[0].description);
        expect(response.body[0]).to.have.property("afterSalesNumber", data.tests[2].LoArray[0].afterSalesNumber);
        //verify Deviations INFO property value "Maintenance"
        expect(response.body[0].deviations).to.have.property("INFO", data.tests[2].LoArray[0].deviations.INFO);



      })
    });


  })


});
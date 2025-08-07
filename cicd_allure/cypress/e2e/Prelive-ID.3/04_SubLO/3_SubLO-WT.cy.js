import { subLO } from '../../Pageobjects/subLabourOperation';
import { IdentityKitprelive } from '../../Pageobjects/IdentityKitPrelive';
import data from '../../../fixtures/LOIS_SubLO.json';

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

  it('Get-SubLO-80518019-WT', () => {

    //Reading Data from Excel sheet
    filePath = 'cypress//e2e//testData//AposnfApiData.xlsx';
    sheetName = 'vCATID3';
    cy.task('readDataFromExcel', {
      filePath, sheetName
    }).then((rows) => {
      subLO.getSubLabourOperationsLOwithDeviationinfo(
        Cypress.env("LOISPreliveEnv"),
        accesstoken,
        rows[2].language,
        rows[2].Brand,
        rows[2].ModelCode,
        rows[2].MKBGroup,
        rows[2].GKBGroup,
        rows[2].INFO,
        rows[2].BaseNo,
        rows[2].LONo,
        0)
      cy.get('@GetSubLOwithLOdeviationInfo').then((response) => {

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

        //verify the Length of Sub-LO
        expect(response.body.length).length.equal(data.tests[5].SubLOLength)
        //verify complete sub-lo array
        expect(response.body).to.deep.equal(data.tests[5].subLoArray)
        //verify response body all array  key properties 
        //Verify response body- Data Types
        response.body.map((SublLOlist, index) => {

          if (index <= 2) {
            expect(SublLOlist).to.have.property("subLopId").to.be.a("string").not.to.be.empty;
            expect(SublLOlist).to.have.property("quantity").to.be.a("number").be.equal(data.tests[5].subLoArray[0].quantity);
            expect(SublLOlist).to.have.property("basenumberIdentifier").to.be.a("string").not.to.be.empty;
            expect(SublLOlist).to.have.property("activityIdentifier").to.be.a("string").not.to.be.empty;
            expect(SublLOlist).to.have.property("connectionCode").to.be.a("string").not.to.be.empty;
            expect(SublLOlist).to.have.property("equipment").to.be.a("string").not.to.be.empty;
            expect(SublLOlist).to.have.property("deviation").to.be.a("object").not.to.be.empty;
            expect(SublLOlist).to.have.property("description").to.be.a("string").not.to.be.empty;
            //verify response body For Deviations  key properties 
            expect(SublLOlist.deviation).to.have.property("INFORMATION").to.be.a("string");
            expect(SublLOlist.deviation).to.have.property("SIDE").to.be.a("string");
            expect(SublLOlist.deviation).to.have.property("ML").to.be.a("string");
            expect(SublLOlist.deviation).to.have.property("EIBO1").to.be.a("string");
            expect(SublLOlist.deviation).to.have.property("EIBO2").to.be.a("string");
          }

        })

        //verify response body With key & value
        expect(response.body[0]).to.have.property("subLopId", data.tests[5].subLoArray[0].subLopId);
        expect(response.body[0]).to.have.property("quantity", data.tests[5].subLoArray[0].quantity);
        expect(response.body[0]).to.have.property("basenumberIdentifier", data.tests[5].subLoArray[0].basenumberIdentifier);
        expect(response.body[0]).to.have.property("activityIdentifier", data.tests[5].subLoArray[0].activityIdentifier);
        expect(response.body[0]).to.have.property("connectionCode", data.tests[5].subLoArray[0].connectionCode);
        expect(response.body[0]).to.have.property("equipment", data.tests[5].subLoArray[0].equipment);
        expect(response.body[0]).to.have.property("description", data.tests[5].subLoArray[0].description);

      })
    });

  });


})
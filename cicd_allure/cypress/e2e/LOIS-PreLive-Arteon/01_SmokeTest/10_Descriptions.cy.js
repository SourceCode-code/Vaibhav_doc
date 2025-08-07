import { LODescription } from '../../Pageobjects/labour_Operation_description';
import { IdentityKitprelive } from '../../Pageobjects/IdentityKitPrelive';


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

  it('Descriptions-20324019', () => {

    //Reading Data from Excel sheet
    filePath = 'cypress//e2e//Testdata//AposnfApiData.xlsx';
    sheetName = 'SmokeTest_Arteon';
    cy.task('readDataFromExcel', {
      filePath, sheetName
    }).then((rows) => {
      LODescription.getLOdescription(
        Cypress.env("LOISPreliveEnv"),
        accesstoken,
        rows[9].language,
        rows[9].Brand,
        rows[9].ModelCode,
        rows[9].MKBGroup,
        rows[9].GKBGroup,
        rows[9].BaseNo,
        rows[9].LONo, 0)
      cy.get('@LOdescription').then((response) => {

        //verify response status code
        expect(response.status, 'Verify Status Code of response').to.be.equal(200)
        //Print Response duration
        cy.log('Response.duration = ' + JSON.stringify(response.duration));

        //verify response body key properties 
        //Verify response body values should not empty
        expect(response.body.id, 'Id').not.to.be.empty;
        expect(response.body.version, 'Version').to.be.a("number");
        expect(response.body.descriptions, 'Descriptions').not.to.be.empty;
        //verify response body key properties and values should not empty inside descriptions array
        response.body.descriptions.forEach((LODesc, index) => {
          expect(LODesc.description, 'Description').not.to.be.empty;
          expect(LODesc.locale, 'Locale').not.to.be.empty;
        })



      })
    });
  })
});
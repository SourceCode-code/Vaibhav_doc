import { LO } from '../../Pageobjects/labourOperations';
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

  it('Language_Length', () => {

    //Reading Data from Excel Arteon sheet
    filePath = 'cypress//e2e//Testdata//AposnfApiData.xlsx';
    sheetName = 'NegativeTest';
    cy.task('readDataFromExcel', {
      filePath, sheetName
    }).then((rows) => {

      LO.getLabourOperations(
        Cypress.env("LOISPreliveEnv"),
        accesstoken,
        rows[0].language,
        rows[0].Brand,
        rows[0].ModelCode,
        rows[0].MKBGroup,
        rows[0].GKBGroup,
        rows[0].BaseNo,
        rows[0].LONo)

      cy.get('@GetLO').then((response) => {

        //verify response status code
        expect(response.status).to.be.equal(400)
      })
    })
  });


})


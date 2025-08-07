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

  it('ModelCode-Length', () => {
    //Reading Data from Excel Arteon sheet
    filePath = 'cypress//e2e//Testdata//AposnfApiData.xlsx';
    sheetName = 'NegativeTest';
    cy.task('readDataFromExcel', {
      filePath, sheetName
    }).then((rows) => {

      LO.getLabourOperations(
        Cypress.env("LOISPreliveEnv"),
        accesstoken,
        rows[2].language,
        rows[2].Brand,
        rows[2].ModelCode,
        rows[2].MKBGroup,
        rows[2].GKBGroup,
        rows[2].BaseNo,
        rows[2].LONo)

      cy.get('@GetLO').then((response) => {
        //verify response status code
        expect(response.status).to.be.equal(400)
      })
    })


  });
})


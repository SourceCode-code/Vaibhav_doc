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

  it('Manufacturer_Length', () => {

    //Reading Data from Excel Arteon sheet
    filePath = 'cypress//e2e//Testdata//AposnfApiData.xlsx';
    sheetName = 'NegativeTest';
    cy.task('readDataFromExcel', {
      filePath, sheetName
    }).then((rows) => {

      LO.getLabourOperations(
        Cypress.env("LOISPreliveEnv"),
        accesstoken,
        rows[1].language,
        rows[1].Brand,
        rows[1].ModelCode,
        rows[1].MKBGroup,
        rows[1].GKBGroup,
        rows[1].BaseNo,
        rows[1].LONo)

      cy.get('@GetLO').then((response) => {
        //verify response status code
        expect(response.status).to.be.equal(400)
      })
    })
  });
})


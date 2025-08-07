import { LOfindMatch } from '../../Pageobjects/labourOperations_findMatch';
import { identityKit } from '../../Pageobjects/IdentityKit';

let accesstoken = '';
let filePath, sheetName;
beforeEach(() => {
  // Call create Access token
  const Token = identityKit.createBaererAccessToken().access_token;
  cy.task('getAccesstoken').then((token) => {
    accesstoken = token;
  })
})

describe('TestSuite Name: call LOIS', () => {

  it('Find-matches-40205001', () => {

    //Reading Data from Excel sheet
    filePath = 'cypress//e2e//Testdata//AposnfApiData.xlsx';
    sheetName = 'NegativeTest';
    cy.task('readDataFromExcel', {
      filePath, sheetName
    }).then((rows) => {
      LOfindMatch.getLabourOperationsByFindMatches(
        Cypress.env("LOISTestEnv"),
        accesstoken,
        rows[1].language,
        rows[1].Brand,
        rows[1].ModelCode,
        rows[1].MKBGroup,
        rows[1].GKBGroup,
        rows[1].LONo)
      cy.get('@findmatchLO').then((response) => {

        //verify response status code
        expect(response.status).to.be.equal(400)

      })
    });
  })
});
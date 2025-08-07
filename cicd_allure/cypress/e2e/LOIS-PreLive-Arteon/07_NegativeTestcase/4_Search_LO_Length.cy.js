import { search } from '../../Pageobjects/labour_Operation_search';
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

  it('Search-LO-Length', () => {

    //Reading Data from Excel Arteon sheet
    filePath = 'cypress//e2e//Testdata//AposnfApiData.xlsx';
    sheetName = 'NegativeTest';
    cy.task('readDataFromExcel', {
      filePath, sheetName
    }).then((rows) => {

      search.getLabourOperationsBySearch(
        Cypress.env("LOISPreliveEnv"),
        accesstoken,
        rows[3].language,
        rows[3].Brand,
        rows[3].ModelCode,
        rows[3].MKBGroup,
        rows[3].GKBGroup,
        rows[3].LONo,
        rows[3].AftersalesNo,
        rows[3].Description
      )

      cy.get('@LOBySearch').then((response) => {
        //verify response status code
        expect(response.status).to.be.equal(500)
      })
    })


  });
})


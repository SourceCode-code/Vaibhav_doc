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

  it('Search-Deacription-Length', () => {

    //Reading Data from Excel Arteon sheet
    filePath = 'cypress//e2e//Testdata//AposnfApiData.xlsx';
    sheetName = 'NegativeTest';
    cy.task('readDataFromExcel', {
      filePath, sheetName
    }).then((rows) => {

      search.getLabourOperationsBySearch(
        Cypress.env("LOISPreliveEnv"),
        accesstoken,
        rows[4].language,
        rows[4].Brand,
        rows[4].ModelCode,
        rows[4].MKBGroup,
        rows[4].GKBGroup,
        rows[4].LONo,
        rows[4].AftersalesNo,
        rows[4].Description
      )

      cy.get('@LOBySearch').then((response) => {
        //verify response status code
        expect(response.status).to.be.equal(400)
      })
    })


  });
})


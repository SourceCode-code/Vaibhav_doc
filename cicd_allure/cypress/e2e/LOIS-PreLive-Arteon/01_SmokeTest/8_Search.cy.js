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

  it('Search-40208019', () => {

    //Reading Data from Excel sheet
    filePath = 'cypress//e2e//Testdata//AposnfApiData.xlsx';
    sheetName = 'SmokeTest_Arteon';
    cy.task('readDataFromExcel', {
      filePath, sheetName
    }).then((rows) => {
      search.getLabourOperationsBySearch(
        Cypress.env("LOISPreliveEnv"),
        accesstoken,
        rows[7].language,
        rows[7].Brand,
        rows[7].ModelCode,
        rows[7].MKBGroup,
        rows[7].GKBGroup,
        rows[7].LONo,
        rows[7].AftersalesNo,
        rows[7].Description)
      cy.get('@LOBySearch').then((response) => {

        //verify response status code
        expect(response.status, 'Verify Status Code of response').to.be.equal(200)
        //Print Response duration
        cy.log('Response.duration = ' + JSON.stringify(response.duration));

        //verify response body key properties 
        //Verify response body values should not empty
        response.body.map((searchlist, index) => {
          expect(searchlist.id, 'Id').not.to.be.empty;
          expect(searchlist.version, 'Version').to.be.a("number");
          expect(searchlist.number, 'Number').not.to.be.empty;
          expect(searchlist.afterSalesNumber, 'AfterSalesNumber').not.to.be.empty;
          expect(searchlist.plainDescription, 'PlainDescription').not.to.be.empty;
        })


      })
    });
  })
});
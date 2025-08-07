import { search } from '../../Pageobjects/labour_Operation_search';
import { IdentityKitQSenv } from '../../Pageobjects/IdentityKitQS';

let accesstoken = '';
let filePath, sheetName;

beforeEach(() => {
  // Call create Access token
  const Token = IdentityKitQSenv.createBaererAccessToken().access_token;
  cy.task('getAccesstoken').then((token) => {
    accesstoken = token;
  })
})



describe('TestSuite Name: call LOIS', () => {

  it('Search-001340A7', () => {

    //Reading Data from Excel sheet
    filePath = 'cypress//e2e//Testdata//AposnfApiData.xlsx';
    sheetName = 'ID3';
    cy.task('readDataFromExcel', {
      filePath, sheetName
    }).then((rows) => {
      search.getLabourOperationsBySearch(
        Cypress.env("LOISQSEnv"),
        accesstoken,
        rows[4].language,
        rows[4].Brand,
        rows[4].ModelCode,
        rows[4].MKBGroup,
        rows[4].GKBGroup,
        rows[4].LONo,
        rows[4].AftersalesNo,
        rows[4].Description)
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
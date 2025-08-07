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

  it('Search_Features-10570013-1X0', () => {

    //Reading Data from Excel sheet
    filePath = 'cypress//e2e//Testdata//AposnfApiData.xlsx';
    sheetName = 'Arteon-Features-1X0';
    cy.task('readDataFromExcel', {
      filePath, sheetName
    }).then((rows) => {
      search.getLabourOperationsBySearchWithFeatures(
        Cypress.env("LOISPreliveEnv"),
        accesstoken,
        rows[0].language,
        rows[0].Brand,
        rows[0].ModelCode,
        rows[0].MKBGroup,
        rows[0].GKBGroup,
        rows[0].LONo,
        rows[0].AftersalesNo,
        rows[0].Description,
        rows[0].PRNumber
      )
      cy.get('@LOBySearchWithFeatures').then((response) => {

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
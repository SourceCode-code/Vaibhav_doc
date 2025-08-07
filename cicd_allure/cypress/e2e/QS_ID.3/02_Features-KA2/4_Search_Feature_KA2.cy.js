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

  it('Search_Features-50559065-KA2', () => {

    //Reading Data from Excel sheet
    filePath = 'cypress//e2e//Testdata//AposnfApiData.xlsx';
    sheetName = 'ID3-Features-KA2';
    cy.task('readDataFromExcel', {
      filePath, sheetName
    }).then((rows) => {
      search.getLabourOperationsBySearchWithFeatures(
        Cypress.env("LOISQSEnv"),
        accesstoken,
        rows[0].language,
        rows[0].Brand,
        rows[0].ModelCode,
        rows[0].MKBGroup,
        rows[0].GKBGroup,
        rows[0].LONo,
        rows[0].AftersalesNo,
        rows[0].Description,
        rows[0].PRNumber)

      cy.get('@LOBySearchWithFeatures').then((response) => {

        //verify response status code 
        expect(response.status).to.be.equal(200)
        //Print Response duration
        cy.log('Response.duration = ' + JSON.stringify(response.duration));

   
         //verify response body key properties 
        //Verify response body- Data Types
        response.body.map((searchlist, index) => {
          expect(searchlist).to.have.property("id").to.be.a("string").not.to.be.empty;
          expect(searchlist).to.have.property("version").to.be.a("number").not.to.be.null;
          expect(searchlist).to.have.property("number").to.be.a("string").not.to.be.empty;
          expect(searchlist).to.have.property("afterSalesNumber").to.be.a("string").not.to.be.empty;
          expect(searchlist).to.have.property("plainDescription").to.be.a("string").not.to.be.empty;
        
        })


      })
    })
  });
})



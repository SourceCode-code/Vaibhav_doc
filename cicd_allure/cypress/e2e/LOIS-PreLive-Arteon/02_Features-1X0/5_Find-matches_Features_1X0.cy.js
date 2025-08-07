import { LOfindMatch } from '../../Pageobjects/labourOperations_findMatch';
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

  it('Find-matches_Features-10570013-1X0', () => {

    //Reading Data from Excel sheet
    filePath = 'cypress//e2e//Testdata//AposnfApiData.xlsx';
    sheetName = 'Arteon-Features-1X0';
    cy.task('readDataFromExcel', {
      filePath, sheetName
    }).then((rows) => {
      LOfindMatch.getLabourOperationsByFindMatchesWithFeatures(
        Cypress.env("LOISPreliveEnv"),
        accesstoken,
        rows[0].language,
        rows[0].Brand,
        rows[0].ModelCode,
        rows[0].MKBGroup,
        rows[0].GKBGroup,
        rows[0].LONo,
        rows[0].PRNumber)
      cy.get('@FindMatchesLOWithFeatures').then((response) => {

        //verify response status code
        expect(response.status, 'Verify Status Code of response').to.be.equal(200)
        //Print Response duration
        cy.log('Response.duration = ' + JSON.stringify(response.duration));

        //verify response body key properties 
        //Verify response body values should not empty
        response.body.map((findmatcheslist, index) => {
          expect(findmatcheslist.id, 'Id').not.to.be.empty;
          expect(findmatcheslist.version, 'Version').to.be.a("number");
          expect(findmatcheslist.description, 'Description').not.to.be.empty;
          //Verify for Deviations data type
          expect(findmatcheslist.deviation, 'Deviation').not.to.be.empty;
          //Verify for engines data type
          expect(findmatcheslist.engines, 'Engines').not.to.be.empty;
          //Verify for  transmissions data type
          expect(findmatcheslist.transmissions, 'Transmissions').not.to.be.empty;
          //Verify for  features data type
          expect(findmatcheslist.features, 'Features').not.to.be.empty;
          //verify response body For Deviations  key properties values
          expect(findmatcheslist.deviation.EIBO1, 'EIBO1').not.to.be.empty;

        })

        //iterate all engine array verify the length of character of engines values
        response.body[0].engines.forEach((engineelement, index) => {
          expect(engineelement.length).length.equal(4)
        })

        //iterate all transmissions array verify the length of character of transmissions values
        response.body[0].transmissions.forEach((transmissionlement, index) => {
          expect(transmissionlement.length).length.equal(3)
        })
        //iterate all transmissions array verify the length of character of features values
        response.body[0].features.forEach((featureselement, index) => {
          expect(featureselement.length).length.equal(3)
        })
        //verify all element value of features array
        expect(response.body[0].features).to.include(rows[0].PRNumber)



      })
    });
  })
});
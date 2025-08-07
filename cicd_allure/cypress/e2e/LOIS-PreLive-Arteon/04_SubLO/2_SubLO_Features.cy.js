import { subLO } from '../../Pageobjects/subLabourOperation';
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

  it('SubLO_Features-90464015-8WM', () => {

    //Reading Data from Excel sheet
    filePath = 'cypress//e2e//Testdata//AposnfApiData.xlsx';
    sheetName = 'vCATArteon';
    cy.task('readDataFromExcel', {
      filePath, sheetName
    }).then((rows) => {
      subLO.getSubLabourOperationsWithFeatures(
        Cypress.env("LOISPreliveEnv"),
        accesstoken,
        rows[1].language,
        rows[1].Brand,
        rows[1].ModelCode,
        rows[1].MKBGroup,
        rows[1].GKBGroup,
        rows[1].BaseNo,
        rows[1].LONo,
        rows[1].PRNumber,
        0)
      cy.get('@GetSubLOWithfeatures').then((response) => {

        //verify response status code
        expect(response.status, 'Verify Status Code of response').to.be.equal(200)
        //Print Response duration
        cy.log('Response.duration = ' + JSON.stringify(response.duration));
        // verify the Length of Sub-LO
        expect(response.body.length.toString(), 'Total quantity of SubLO').length.equal(rows[1].SubLOLength);
        //verify response body all array  key properties 
        //Verify response body values should not empty
        response.body.map((SublLOlist, index) => {
          if (index <= 2) {
            expect(SublLOlist.subLopId, 'SubLopId').not.to.be.empty;
            expect(SublLOlist.quantity, 'Quantity').to.be.a("number");
            expect(SublLOlist.basenumberIdentifier, 'BasenumberIdentifier').not.to.be.empty;
            expect(SublLOlist.activityIdentifier, 'ActivityIdentifier').not.to.be.empty;
            expect(SublLOlist.deviation, 'Deviation').not.to.be.empty;
            expect(SublLOlist.description, 'Description').not.to.be.empty;
          }
        })

      })
    });

  });


})
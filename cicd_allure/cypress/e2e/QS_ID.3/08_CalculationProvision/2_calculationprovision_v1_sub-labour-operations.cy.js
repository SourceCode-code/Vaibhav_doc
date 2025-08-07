import { subLO } from '../../Pageobjects/subLabourOperation';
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

    it('New_LOIS_SubLO_ID.3', () => {

        //Reading Data from Excel sheet
        filePath = 'cypress//e2e//Testdata//AposnfApiData.xlsx';
        sheetName = 'ID3';
        cy.task('readDataFromExcel', {
            filePath, sheetName
        }).then((rows) => {
            subLO.get_New_SubLabourOperations(
                Cypress.env("LOISQSEnv"),
                accesstoken,
                rows[2].language,
                rows[2].Brand,
                rows[2].ModelCode,
                rows[2].MKBGroup,
                rows[2].GKBGroup,
                rows[2].BaseNo,
                rows[2].LONo,
                0)
            cy.get('@GetnewSubLO').then((response) => {

                //verify response status code
                expect(response.status, 'Verify Status Code of response').to.be.equal(200)
                //Print Response duration
                cy.log('Response.duration = ' + JSON.stringify(response.duration));
                // verify the Length of Sub-LO
                expect(response.body.length.toString(), 'Total quantity of SubLO').length.equal(rows[2].SubLOLength);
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
    })
});
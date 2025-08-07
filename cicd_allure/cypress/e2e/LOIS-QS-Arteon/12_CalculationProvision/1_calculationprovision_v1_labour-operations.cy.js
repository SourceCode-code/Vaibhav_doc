import { LO } from '../../Pageobjects/labourOperations';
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

    it('New_LOIS_LO_Arteon', () => {

        //Reading Data from Excel sheet
        filePath = 'cypress//e2e//Testdata//AposnfApiData.xlsx';
        sheetName = 'SmokeTest_Arteon';
        cy.task('readDataFromExcel', {
            filePath, sheetName
        }).then((rows) => {
            LO.get_NewLabourOperations(
                Cypress.env("LOISQSEnv"),
                accesstoken,
                rows[0].language,
                rows[0].Brand,
                rows[0].ModelCode,
                rows[0].MKBGroup,
                rows[0].GKBGroup,
                rows[0].BaseNo,
                rows[0].LONo,
                0)
            cy.get('@newGetLO').then((response) => {

                //verify response status code
                expect(response.status, 'Verify Status Code of response').to.be.equal(200)
                //Print Response duration time
                cy.log('Response.duration = ' + JSON.stringify(response.duration));

                //verify response body all array  key properties 
                //Verify response body values should not empty
                response.body.forEach((LOlist, index) => {
                    expect(LOlist.id, 'Id').not.to.be.empty;
                    expect(LOlist.version, 'Version').to.be.a("number");
                    expect(LOlist.basenumberIdentifier, 'BasenumberIdentifier').not.to.be.empty;
                    expect(LOlist.activityIdentifier, 'ActivityIdentifier').not.to.be.empty;
                    expect(LOlist.description, 'Description').not.to.be.empty;
                    expect(LOlist.deviations, 'Deviations').not.to.be.empty;
                    expect(LOlist.afterSalesNumber, 'AfterSalesNumber').not.to.be.empty;

                })

            })
        });
    })
});
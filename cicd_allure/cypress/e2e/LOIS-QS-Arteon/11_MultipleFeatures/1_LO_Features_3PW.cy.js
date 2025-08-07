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

    it('LO_with_Features-70429023-3PW', () => {

        //Reading Data from Excel sheet
        filePath = 'cypress//e2e//Testdata//AposnfApiData.xlsx';
        sheetName = 'Features';
        cy.task('readDataFromExcel', {
            filePath, sheetName
        }).then((rows) => {
            LO.getLabourOperationsByfeatures(
                Cypress.env("LOISQSEnv"),
                accesstoken,
                rows[3].language,
                rows[3].Brand,
                rows[3].ModelCode,
                rows[3].MKBGroup,
                rows[3].GKBGroup,
                rows[3].BaseNo,
                rows[3].LONo,
                rows[3].PRNumber)
            cy.get('@GetLOWithfeatures').then((response) => {

                //verify response status code
                expect(response.status, 'Verify Status Code of response').to.be.equal(200)
                //Print Response duration time
                cy.log('Response.duration = ' + JSON.stringify(response.duration));
                // verify the Length ofLO
                expect(response.body.length.toString(), 'Total quantity of LOLength').length.equal(rows[3].LOLength);

                //verify response body all array  key properties 
                //Verify response body value should not empty
                response.body.forEach((LOlist, index) => {
                    expect(LOlist.id, 'Id').not.to.be.empty;
                    expect(LOlist.version, 'Version').to.be.a("number");
                    expect(LOlist.basenumberIdentifier, 'BasenumberIdentifier').not.to.be.empty;
                    expect(LOlist.activityIdentifier, 'ActivityIdentifier').not.to.be.empty;
                    expect(LOlist.description, 'Description').not.to.be.empty;
                    expect(LOlist.deviations, 'Deviations').not.to.be.empty;
                    expect(LOlist.afterSalesNumber, 'AfterSalesNumber').not.to.be.empty;
                    //verify response body For Deviations  key properties 
                    expect(LOlist.deviations.INFO, "Info").not.to.be.empty;
                })


            })
        });

    })
});
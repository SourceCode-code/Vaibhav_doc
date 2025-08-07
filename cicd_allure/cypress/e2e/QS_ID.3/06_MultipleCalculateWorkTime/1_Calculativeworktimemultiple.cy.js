import { calculateTime } from '../../Pageobjects/calculateWorkTime';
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

    it('Calculativeworktimemultiple-40708055-60604019-80703017', () => {

        //Reading Data from Excel sheet
        filePath = 'cypress//e2e//Testdata//AposnfApiData.xlsx';
        sheetName = 'vCATID3';
        cy.task('readDataFromExcel', {
            filePath, sheetName
        }).then((rows) => {
            calculateTime.getCalculateWorkTimeForMultipleLO(
                Cypress.env("LOISQSEnv"),
                accesstoken,
                rows[3].language,
                rows[3].Brand,
                rows[3].ModelCode,
                rows[3].MKBGroup,
                rows[3].GKBGroup,
                rows[3].BaseNo,
                rows[4].BaseNo,
                rows[5].BaseNo,
                rows[3].LONo,
                rows[4].LONo,
                rows[5].LONo,
                rows[3].PRNumber,
                2,
                0,
                1)
            cy.get('@GetcalculateWorkTimeWithMultipleLO').then((response) => {
                //verify response status code
                expect(response.status, 'Verify Status Code of response').to.be.equal(200)
                //Print Response duration
                cy.log('Response.duration = ' + JSON.stringify(response.duration));

                //verify response body key properties 
                //Verify response body values should not empty
                expect(response.body.workTime, 'WorkTime').be.equal(response.body.calculationPositions[0].workTime + response.body.calculationPositions[1].workTime + response.body.calculationPositions[2].workTime).not.to.be.lte(0);
                expect(response.body.effectiveWorkTime, 'EffectiveWorkTime').be.equal(response.body.calculationPositions[0].effectiveWorkTime + response.body.calculationPositions[1].effectiveWorkTime + response.body.calculationPositions[2].effectiveWorkTime).not.to.be.lte(0);
                expect(response.body.calculationPositions, 'LabourOperations').not.to.be.empty;
                //verify response body labourOperations body values should not empty
                response.body.calculationPositions.forEach((calculateWorkTimearray, index) => {
                    expect(calculateWorkTimearray.id, 'Id').not.to.be.empty;
                    expect(calculateWorkTimearray.version, 'Version').to.be.a("number");
                    expect(calculateWorkTimearray.workTime, 'WorkTime').to.be.a("number");
                    expect(calculateWorkTimearray.effectiveWorkTime, 'EffectiveWorkTime').to.be.a("number");
                })

            })
        });
    })
});
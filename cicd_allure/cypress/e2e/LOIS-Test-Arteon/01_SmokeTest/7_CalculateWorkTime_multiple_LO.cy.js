import { calculateTime } from '../../Pageobjects/calculateWorkTime';
import { identityKit } from '../../Pageobjects/IdentityKit';

let accesstoken = '';
let filePath, sheetName;
beforeEach(() => {
    // Call create Access token
    const Token = identityKit.createBaererAccessToken().access_token;
    cy.task('getAccesstoken').then((token) => {
        accesstoken = token;
    })
})

//run on github actions
describe('TestSuite Name: call LOIS', () => {

    it('CalculateWorkTime_multiple-606220P3', () => {

        //Reading Data from Excel sheet
        filePath = 'cypress//e2e//Testdata//AposnfApiData.xlsx';
        sheetName = 'SmokeTest_Arteon';
        cy.task('readDataFromExcel', {
            filePath, sheetName
        }).then((rows) => {
            calculateTime.getCalculateWorkTimeForTwoLO(
                Cypress.env("LOISTestEnv"),
                accesstoken,
                rows[6].language,
                rows[6].Brand,
                rows[6].ModelCode,
                rows[6].MKBGroup,
                rows[6].GKBGroup,
                rows[6].BaseNo,
                rows[6].LONo, 0, 1)
            cy.get('@GetcalculateWorkTimeWithTwoLO').then((response) => {
                //verify response status code
                expect(response.status, 'Verify Status Code of response').to.be.equal(200)
                //Print Response duration
                cy.log('Response.duration = ' + JSON.stringify(response.duration));

                //verify response body key properties 
                //Verify response body values should not empty
                expect(response.body.workTime, 'WorkTime').be.equal(response.body.calculationPositions[0].workTime + response.body.calculationPositions[1].workTime).not.to.be.lte(0);
                expect(response.body.effectiveWorkTime, 'EffectiveWorkTime').be.equal(response.body.calculationPositions[0].effectiveWorkTime + response.body.calculationPositions[1].effectiveWorkTime).not.to.be.lte(0);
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
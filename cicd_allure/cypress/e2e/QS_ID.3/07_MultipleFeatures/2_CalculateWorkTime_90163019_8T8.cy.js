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

    it('CalculateWorkTime_Single-90163019_8T8', () => {

        //Reading Data from Excel sheet
        filePath = 'cypress//e2e//Testdata//AposnfApiData.xlsx';
        sheetName = 'Features';
        cy.task('readDataFromExcel', {
            filePath, sheetName
        }).then((rows) => {
            calculateTime.getCalculateWorkTimeForOneLOWithFeatures(
                Cypress.env("LOISQSEnv"),
                accesstoken,
                rows[6].language,
                rows[6].Brand,
                rows[6].ModelCode,
                rows[6].MKBGroup,
                rows[6].GKBGroup,
                rows[6].BaseNo,
                rows[6].LONo,
                rows[6].PRNumber, 0)
            cy.get('@GetcalculateWorkTimeOfOneLOWithFeatures').then((response) => {

                //verify response status code
                expect(response.status, 'Verify Status Code of response').to.be.equal(200)
                //Print Response duration
                cy.log('Response.duration = ' + JSON.stringify(response.duration));

                //verify response body key properties 
                //Verify response body value should not empty
                expect(response.body.workTime, 'WorkTime').be.equal(Number(rows[6].ZE)).not.to.be.lte(0);
               // expect(response.body.effectiveWorkTime, 'EffectiveWorkTime').be.equal(Number(rows[6].ZE)).not.to.be.lte(0);
                expect(response.body.calculationPositions, 'LabourOperations').not.to.be.empty;
                //verify response body labourOperations body values
                response.body.calculationPositions.forEach((calculateWorkTimearray, index) => {
                    expect(calculateWorkTimearray.id, 'Id').not.to.be.empty;
                    expect(calculateWorkTimearray.version, 'Version').to.be.a("number");
                    expect(calculateWorkTimearray.workTime, 'WorkTime').be.equal(Number(rows[6].ZE)).not.to.be.lte(0);
                    expect(calculateWorkTimearray.effectiveWorkTime, 'EffectiveWorkTime').be.equal(Number(rows[6].ZE)).not.to.be.lte(0);
                })



            })
        });
    })
});
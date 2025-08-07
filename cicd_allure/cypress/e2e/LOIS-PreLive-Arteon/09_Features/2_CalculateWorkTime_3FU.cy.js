import { calculateTime } from '../../Pageobjects/calculateWorkTime';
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

  it('CalculateWorkTime_Single-501090M5-3FU', () => {

    //Reading Data from Excel sheet
    filePath = 'cypress//e2e//Testdata//AposnfApiData.xlsx';
    sheetName = 'Features';
    cy.task('readDataFromExcel', {
      filePath, sheetName
    }).then((rows) => {
      calculateTime.getCalculateWorkTimeForOneLOWithFeatures(
        Cypress.env("LOISPreliveEnv"),
        accesstoken,
        rows[1].language,
        rows[1].Brand,
        rows[1].ModelCode,
        rows[1].MKBGroup,
        rows[1].GKBGroup,
        rows[1].BaseNo,
        rows[1].LONo,
        rows[1].PRNumber, 0)
      cy.get('@GetcalculateWorkTimeOfOneLOWithFeatures').then((response) => {

        //verify response status code
        expect(response.status, 'Verify Status Code of response').to.be.equal(200)
        //Print Response duration
        cy.log('Response.duration = ' + JSON.stringify(response.duration));

        //verify response body key properties 
        //Verify response body value should not empty
        expect(response.body.workTime, 'WorkTime').be.equal(Number(rows[1].ZE)).not.to.be.lte(0);
        expect(response.body.effectiveWorkTime, 'EffectiveWorkTime').be.equal(Number(rows[1].ZE)).not.to.be.lte(0);
        expect(response.body.labourOperations, 'LabourOperations').not.to.be.empty;
        //verify response body labourOperations body values should not empty
        response.body.labourOperations.forEach((calculateWorkTimearray, index) => {
          expect(calculateWorkTimearray.id, 'Id').not.to.be.empty;
          expect(calculateWorkTimearray.version, 'Version').to.be.a("number");
          expect(calculateWorkTimearray.workTime, 'WorkTime').be.equal(Number(rows[1].ZE)).not.to.be.lte(0);
          expect(calculateWorkTimearray.effectiveWorkTime, 'EffectiveWorkTime').be.equal(Number(rows[1].ZE)).not.to.be.lte(0);
        })


      })
    });
  })
});

import { calculateTime } from '../../Pageobjects/calculateWorkTime';
import { IdentityKitprelive } from '../../Pageobjects/IdentityKitPrelive';
import data from '../../../fixtures/LOIS_MultipleLO.json';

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

    it('CalculateWorkTime-40708055-60604019-80703017', () => {

        //Reading Data from Excel sheet
        filePath = 'cypress//e2e//testData//AposnfApiData.xlsx';
        sheetName = 'vCATID3';
        cy.task('readDataFromExcel', {
            filePath, sheetName
        }).then((rows) => {
            calculateTime.getCalculateWorkTimeForMultipleLO(
                Cypress.env("LOISPreliveEnv"),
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
                expect(response.status).to.be.equal(200)
                //Print Response duration
                cy.log('Response.duration = ' + JSON.stringify(response.duration));

                //verify complete array
                expect(response.body.labourOperations).to.deep.equal(data.tests[3].labourOperations)

                //Verify response headers
                expect(response).to.include.keys("headers", "duration");
                expect(response.headers).to.have.property(
                    "content-type",
                    "application/json"
                );
                expect(response.headers).property("content-type").to.be.a("string");

                //verify response body key properties 
                //Verify response body- Data Types
                expect(response.body).to.have.property("workTime").to.be.a("number").be.equal(data.tests[3].workTime);
                expect(response.body).to.have.property("effectiveWorkTime").to.be.a("number").be.equal(data.tests[3].effectiveWorkTime);
                expect(response.body).to.have.property("labourOperations").to.be.a("array").not.to.be.empty;
                //verify response body labourOperations body key and Data Types
                response.body.labourOperations.forEach((calculateWorkTimearray, index) => {
                    expect(calculateWorkTimearray).to.have.property("id").to.be.a("string").not.to.be.empty;
                    expect(calculateWorkTimearray).to.have.property("version").to.be.a("number").be.equal(data.tests[3].labourOperations[0].version);
                    expect(calculateWorkTimearray).to.have.property("workTime").to.be.a("number");
                    expect(calculateWorkTimearray).to.have.property("effectiveWorkTime").to.be.a("number");
                })


                //verify response body With key & value
                expect(response.body).to.have.property("workTime", data.tests[3].workTime);
                expect(response.body).to.have.property("effectiveWorkTime", data.tests[3].effectiveWorkTime);

                //verify response body 1st array labourOperations key & value
                expect(response.body.labourOperations[0]).to.have.property("id", data.tests[3].labourOperations[0].id);
                expect(response.body.labourOperations[0]).to.have.property("version", data.tests[3].labourOperations[0].version);
                expect(response.body.labourOperations[0]).to.have.property("workTime", data.tests[3].labourOperations[0].workTime);
                expect(response.body.labourOperations[0]).to.have.property("effectiveWorkTime", data.tests[3].labourOperations[0].effectiveWorkTime);

                //verify response body 2nd array labourOperations key & value
                expect(response.body.labourOperations[1]).to.have.property("id", data.tests[3].labourOperations[1].id);
                expect(response.body.labourOperations[1]).to.have.property("version", data.tests[3].labourOperations[1].version);
                expect(response.body.labourOperations[1]).to.have.property("workTime", data.tests[3].labourOperations[1].workTime);
                expect(response.body.labourOperations[1]).to.have.property("effectiveWorkTime", data.tests[3].labourOperations[1].effectiveWorkTime);

                //verify response body 3rd array labourOperations key & value
                expect(response.body.labourOperations[2]).to.have.property("id", data.tests[3].labourOperations[2].id);
                expect(response.body.labourOperations[2]).to.have.property("version", data.tests[3].labourOperations[2].version);
                expect(response.body.labourOperations[2]).to.have.property("workTime", data.tests[3].labourOperations[2].workTime);
                expect(response.body.labourOperations[2]).to.have.property("effectiveWorkTime", data.tests[3].labourOperations[2].effectiveWorkTime);


            })
        });
    })
});
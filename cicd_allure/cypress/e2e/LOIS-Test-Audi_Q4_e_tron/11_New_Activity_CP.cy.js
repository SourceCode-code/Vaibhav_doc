import { CP } from '../Pageobjects/CalculationProvision';
import { identityKit } from '../Pageobjects/IdentityKit';

let accesstoken = '';

beforeEach(() => {
    // Call create Access token
    const Token = identityKit.createBaererAccessToken().access_token;
    cy.task('getAccesstoken').then((token) => {
        accesstoken = token;
    })
})


describe('TestSuite Name: call LOIS', () => {

    it('Activity CalculationProvision', () => {
        CP.getActivityCalculationProvision(
            Cypress.env("LOISTestEnv"),
            accesstoken,
            "en-GB",
            "19")
        cy.get('@GetActivityCP').then((response) => {
            //verify response status code
            expect(response.status, 'Verify Status Code of response').to.be.equal(200)

            //Print Response duration
            cy.log('Response.duration = ' + JSON.stringify(response.duration));

            //Verify response body values should not empty
            expect(response.body.activityCode, "activityCode").not.to.be.empty;
            expect(response.body.description, "description").not.to.be.empty;

        })

    })
});
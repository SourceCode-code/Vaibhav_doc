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

    it('workshop-areas CalculationProvision', () => {
        CP.getDegreesOfComplexityCalculationProvision(
            Cypress.env("LOISTestEnv"),
            accesstoken)
        cy.get('@Getdegreesofcomplexity').then((response) => {
            //verify response status code
            expect(response.status, 'Verify Status Code of response').to.be.equal(200)

            //Print Response duration
            cy.log('Response.duration = ' + JSON.stringify(response.duration));

            response.body.forEach(element => {
                expect(element).to.be.a('number')
            });

        })

    })
});
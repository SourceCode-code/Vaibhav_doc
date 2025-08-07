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

    it('Basenumber CalculationProvision', () => {


        CP.getBasenumberCalculationProvision(
            Cypress.env("LOISTestEnv"),
            accesstoken,
            "en-GB",
            "505410")
        cy.get('@GetBasenoCP').then((response) => {

            //verify response status code
            expect(response.status, 'Verify Status Code of response').to.be.equal(200)

            //Print Response duration
            cy.log('Response.duration = ' + JSON.stringify(response.duration));

            //Verify response body values should not empty
            expect(response.body.basenumberCode, "basenumber").not.to.be.empty;
            expect(response.body.descriptionSingular, "descriptionPlural").not.to.be.empty;
            expect(response.body.descriptionPlural, "descriptionPlural").not.to.be.empty;

        })

    })
});
import { LO } from '../../Pageobjects/labourOperations';
import { identityKit } from '../../Pageobjects/IdentityKit';
import data from '../../../fixtures/1_LOIS_Arteon.json';





describe('TestSuite Name: call LOIS', () => {
	
	let accesstoken = '';
	
	beforeEach(() => {
  // Call create Access token
  const Token = identityKit.createBaererAccessToken().access_token;
  cy.task('getAccesstoken').then((token) => {
    accesstoken = token;
  })
})


  it('LO_without_WT_Features-40489015', () => {


    LO.getLabourOperations(
      Cypress.env("LOISTestEnv"),
      accesstoken,
      data.tests[0].language,
      data.tests[0].Brand,
      data.tests[0].ModelCode,
      data.tests[0].MKBGroup,
      data.tests[0].GKBGroup,
      data.tests[0].BaseNo,
      data.tests[0].LONo)

    cy.get('@GetLO').then((response) => {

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

  })
});

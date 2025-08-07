import { LO } from '../../Pageobjects/labourOperations';
import { identityKit } from '../../Pageobjects/IdentityKit';
import data from '../../../fixtures/1_LOIS_Arteon.json';

let accesstoken = '';

beforeEach(() => {
  // Call create Access token
  const Token = identityKit.createBaererAccessToken().access_token;
  cy.task('getAccesstoken').then((token) => {
    accesstoken = token;
  })
})

describe('TestSuite Name: call LOIS', () => {

  it('LO_with_WT-30990255', () => {


    LO.getLabourOperationsBydeviationInformation(
      Cypress.env("LOISTestEnv"),
      accesstoken,
      data.tests[1].language,
      data.tests[1].Brand,
      data.tests[1].ModelCode,
      data.tests[1].MKBGroup,
      data.tests[1].GKBGroup,
      data.tests[1].BaseNo,
      data.tests[1].LONo,
      data.tests[1].INFO)
    cy.get('@GetLOWithDeviationInformation').then((response) => {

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
        //verify response body For Deviations  key properties
        expect(LOlist.deviations.INFO, "Info").not.to.be.empty;

      })

    })


  })

});
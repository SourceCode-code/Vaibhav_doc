class calculationprovision {

    //This method is used for get basenumber response for calculation provision
    getBasenumberCalculationProvision(
        envurl,
        access_token,
        language,
        basenumbers) {
        cy.api({
            method: 'GET',
            url: envurl + 'lois/calculationprovision/v1/basenumber/' + basenumbers,
            headers: {
                'Authorization': 'Bearer ' + access_token
            },
            failOnStatusCode: false,
            qs: {
                "language": language,
                "basenumbers": basenumbers
            }
        }).as("GetBasenoCP");
    }

    //This method is used for get activity response for calculation provision
    getActivityCalculationProvision(
        envurl,
        access_token,
        language,
        activityCode) {
        cy.api({
            method: 'GET',
            url: envurl + 'lois/calculationprovision/v1/activity/' + activityCode,
            headers: {
                'Authorization': 'Bearer ' + access_token
            },
            failOnStatusCode: false,
            qs: {
                "language": language,
                "activityCode": activityCode
            }
        }).as("GetActivityCP");
    }

    //This method is used for get WorkshopAreas response
    getWorkshopAreasCalculationProvision(
        envurl,
        access_token,
    ) {
        cy.api({
            method: 'GET',
            url: envurl + 'lois/calculationprovision/v1/workshop-areas',
            headers: {
                'Authorization': 'Bearer ' + access_token
            },
            failOnStatusCode: false
        }).as("Getworkshopareas");
    }

    //This method is used for get WorkshopAreas response
    getDegreesOfComplexityCalculationProvision(
        envurl,
        access_token,
    ) {
        cy.api({
            method: 'GET',
            url: envurl + 'lois/calculationprovision/v1/degrees-of-complexity',
            headers: {
                'Authorization': 'Bearer ' + access_token
            },
            failOnStatusCode: false
        }).as("Getdegreesofcomplexity");
    }




}
export const CP = new calculationprovision
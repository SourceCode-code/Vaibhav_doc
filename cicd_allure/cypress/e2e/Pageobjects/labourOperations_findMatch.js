class labourOperations_findMatch {

    //This method is used for get LO by findmatch parameters
    getLabourOperationsByFindMatches(
        envurl,
        access_token,
        language,
        manufacturer,
        modelCode,
        engines,
        transmissions,
        labourOperation) {
        cy.api({
            method: 'GET',
            url: envurl + 'lois/v2/labour-operations/find-matches?labourOperation',
            headers: {
                'Authorization': 'Bearer ' + access_token
            },
            failOnStatusCode: false,
            qs: {
                "language": language,
                "manufacturer": manufacturer,
                "modelCode": modelCode,
                "engines": engines,
                "transmissions": transmissions,
                "labourOperation": labourOperation,
            }
        }).as('findmatchLO')

    }

       //This method is used for get LO by findmatch parameters
       getLabourOperationsByFindMatchesWithFeatures(
        envurl,
        access_token,
        language,
        manufacturer,
        modelCode,
        engines,
        transmissions,
        labourOperation,
        features) {
        cy.api({
            method: 'GET',
            url: envurl + 'lois/v2/labour-operations/find-matches?labourOperation',
            headers: {
                'Authorization': 'Bearer ' + access_token
            },
            failOnStatusCode: false,
            qs: {
                "language": language,
                "manufacturer": manufacturer,
                "modelCode": modelCode,
                "engines": engines,
                "transmissions": transmissions,
                "labourOperation": labourOperation,
                "features": features
            }
        }).as('FindMatchesLOWithFeatures')

    }

}

export const LOfindMatch = new labourOperations_findMatch();
class labour_Operation_search {

    //This method is used for get LO by search parameters
    getLabourOperationsBySearch(
        envurl,
        access_token,
        language,
        manufacturer,
        modelCode,
        engines,
        transmissions,
        labourOperation,
        afterSalesNumber,
        description) {
        cy.api({
            method: 'GET',
            url: envurl + 'lois/v2/labour-operations/search?labourOperation',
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
                "afterSalesNumber": afterSalesNumber,
                "description": description
            }
        }).as('LOBySearch')
    }


    //This method is used for get LO by search parameters
    getLabourOperationsBySearchWithFeatures(
        envurl,
        access_token,
        language,
        manufacturer,
        modelCode,
        engines,
        transmissions,
        labourOperation,
        afterSalesNumber,
        description,
        features) {
        cy.api({
            method: 'GET',
            url: envurl + 'lois/v2/labour-operations/search?labourOperation',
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
                "afterSalesNumber": afterSalesNumber,
                "description": description,
                "features": features
            }
        }).as('LOBySearchWithFeatures')
    }


}

export const search = new labour_Operation_search();
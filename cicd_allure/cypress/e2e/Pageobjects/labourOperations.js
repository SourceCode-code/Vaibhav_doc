class labourOperations {

    //This method is used for get labour-operations without deviationInformation, features 
    getLabourOperations(
        envurl,
        access_token,
        language,
        manufacturer,
        modelCode,
        engines,
        transmissions,
        basenumbers,
        labourOperationNumbers) {
        cy.api({
            method: 'GET',
            url: envurl + 'lois/v2/labour-operations',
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
                "basenumbers": basenumbers,
                "labourOperationNumbers": labourOperationNumbers
            }
        }).as("GetLO");
    }

    //This method is used for get labour-operations with only BaseNo
    getLabourOperationsWithBaseno(
        envurl,
        access_token,
        language,
        manufacturer,
        modelCode,
        engines,
        transmissions,
        basenumbers) {
        cy.api({
            method: 'GET',
            url: envurl + 'lois/v2/labour-operations',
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
                "basenumbers": basenumbers
            }
        }).as("GetLOWithBaseNo");
    }

    //This method is used for get labour-operations with  deviationInformation 
    getLabourOperationsBydeviationInformation(
        envurl,
        access_token,
        language,
        manufacturer,
        modelCode,
        engines,
        transmissions,
        basenumbers,
        labourOperationNumbers,
        deviationInformation) {
        cy.api({
            method: 'GET',
            url: envurl + 'lois/v2/labour-operations',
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
                "basenumbers": basenumbers,
                "labourOperationNumbers": labourOperationNumbers,
                "deviationInformation": deviationInformation
            }
        }).as("GetLOWithDeviationInformation");
    }

    //This method is used for get labour-operations with features 
    getLabourOperationsByfeatures(
        envurl,
        access_token,
        language,
        manufacturer,
        modelCode,
        engines,
        transmissions,
        basenumbers,
        labourOperationNumbers,
        features) {
        cy.api({
            method: 'GET',
            url: envurl + 'lois/v2/labour-operations',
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
                "basenumbers": basenumbers,
                "labourOperationNumbers": labourOperationNumbers,
                "features": features
            }
        }).as("GetLOWithfeatures");
    }

    //This method is used for get labour-operations with  deviationInformation, features 
    getLabourOperationsBydeviationInformationAndfeatures(
        envurl,
        access_token,
        language,
        manufacturer,
        modelCode,
        engines,
        transmissions,
        basenumbers,
        labourOperationNumbers,
        deviationInformation,
        features) {
        cy.api({
            method: 'GET',
            url: envurl + 'lois/v2/labour-operations',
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
                "basenumbers": basenumbers,
                "labourOperationNumbers": labourOperationNumbers,
                "deviationInformation": deviationInformation,
                "features": features
            }
        }).as("GetLOWithDeviationInformationandfeatures");
    }


    //This method is used for get Multiple labour-operations with Deviation and features 
    getMultipleLabourOperationsWithDeviationfeatures(
        envurl,
        access_token,
        language,
        manufacturer,
        modelCode,
        engines,
        transmissions,
        basenumbers1,
        basenumbers2,
        basenumbers3,
        labourOperationNumbers1,
        labourOperationNumbers2,
        labourOperationNumbers3,
        deviationInformation,
        features) {
        cy.api({
            method: 'GET',
            url: envurl + 'lois/v2/labour-operations',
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
                "basenumbers": [basenumbers1, basenumbers2, basenumbers3],
                "labourOperationNumbers": [labourOperationNumbers1, labourOperationNumbers2, labourOperationNumbers3],
                "deviationInformation": deviationInformation,
                "features": features,
            }
        }).as("GetMultiLOWithdeviationfeatures");
    }

    //This method is used for get Multiple labour-operations with features 
    getMultipleLabourOperationsByfeatures(
        envurl,
        access_token,
        language,
        manufacturer,
        modelCode,
        engines,
        transmissions,
        basenumbers1,
        basenumbers2,
        basenumbers3,
        labourOperationNumbers1,
        labourOperationNumbers2,
        labourOperationNumbers3,
        features) {
        cy.api({
            method: 'GET',
            url: envurl + 'lois/v2/labour-operations',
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
                "basenumbers": [basenumbers1, basenumbers2, basenumbers3],
                "labourOperationNumbers": [labourOperationNumbers1, labourOperationNumbers2, labourOperationNumbers3],
                "features": features,
            }
        }).as("GetMultiLOWithfeatures");
    }

    //NewLOISLO
    //This method used for get New labourOperation by using labourOperation Id with diffrent URL
    get_NewLabourOperations(
        envurl,
        access_token,
        language,
        manufacturer,
        modelCode,
        engines,
        transmissions,
        basenumbers,
        labourOperationNumbers,
        LOIndex) {
        cy.api({
            method: 'GET',
            url: envurl + 'lois/v2/labour-operations',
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
                "basenumbers": basenumbers,
                "labourOperationNumbers": labourOperationNumbers
            }
        }).then((Response) => {
            //cy.log('Response.body = ' + JSON.stringify(Response.body[0].id));
            let LOid = Response.body[LOIndex].id;
            cy.api({
                method: 'GET',
                url: envurl + 'lois/calculationprovision/v1/labour-operations?lopIds=' + LOid,
                headers: {
                    'Authorization': 'Bearer ' + access_token
                },
                failOnStatusCode: false,
                qs: {
                    "language": language,
                    "manufacturer": manufacturer,
                    "modelCode": modelCode,
                    "engines": engines,
                    "transmissions": transmissions
                }
            }).as("newGetLO");

        });


    }


}

export const LO = new labourOperations();
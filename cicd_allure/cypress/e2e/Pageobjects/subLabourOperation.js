class subLabourOperation {


    //This method used for get sublabourOperation by using labourOperation Id
    getSubLabourOperations(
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
            let subLOid = Response.body[LOIndex].id;
            cy.api({
                method: 'GET',
                url: envurl + 'lois/v2/labour-operations/' + subLOid + '/version/1/sub-labour-operations',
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
            }).as("GetSubLO");

        });


    }


    //this method used for get sublabourOperation by using labourOperation Id and features
    getSubLabourOperationsWithFeatures(
        envurl,
        access_token,
        language,
        manufacturer,
        modelCode,
        engines,
        transmissions,
        basenumbers,
        labourOperationNumbers,
        features,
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
                "labourOperationNumbers": labourOperationNumbers,
                "features": features
            }
        }).then((Response) => {
            // cy.log('Response.body = ' + JSON.stringify(Response.body[0].id));
            let subLOid = Response.body[LOIndex].id;
            cy.api({
                method: 'GET',
                url: envurl + 'lois/v2/labour-operations/' + subLOid + '/version/1/sub-labour-operations',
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
                    "features": features
                }
            }).as("GetSubLOWithfeatures");

        });

    }


    //this method used for get sublabourOperation by using labourOperation Id with LO have deviationInformation
    getSubLabourOperationsLOwithDeviationinfo(
        envurl,
        access_token,
        language,
        manufacturer,
        modelCode,
        engines,
        transmissions,
        deviationInformation,
        basenumbers,
        labourOperationNumbers,
        LOIndex) {
        cy.api({
            method: 'GET',
            url: envurl + 'lois/v2/labour-operations',
            headers: {
                'Authorization': 'Bearer ' + access_token
            },
            qs: {
                "language": language,
                "manufacturer": manufacturer,
                "modelCode": modelCode,
                "engines": engines,
                "transmissions": transmissions,
                "deviationInformation": deviationInformation,
                "basenumbers": basenumbers,
                "labourOperationNumbers": labourOperationNumbers,

            }
        }).then((Response) => {
            // cy.log('Response.body = ' + JSON.stringify(Response.body[0].id));
            let subLOid = Response.body[LOIndex].id;
            cy.api({
                method: 'GET',
                url: envurl + 'lois/v2/labour-operations/' + subLOid + '/version/1/sub-labour-operations',
                headers: {
                    'Authorization': 'Bearer ' + access_token
                },
                qs: {
                    "language": language,
                    "manufacturer": manufacturer,
                    "modelCode": modelCode,
                    "engines": engines,
                    "transmissions": transmissions
                }
            }).as("GetSubLOwithLOdeviationInfo");

        });


    }

    //This method used for get sublabourOperation by using labourOperation Id for version 3
    getSubLabourOperationsV3(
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
            let subLOid = Response.body[LOIndex].id;
            cy.api({
                method: 'GET',
                url: envurl + 'lois/v3/labour-operations/' + subLOid + '/sub-labour-operations',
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
 
            }).as("GetSubLOv3");
 
        });
 
    }

    //New Sub LO
    //This method used for get New-sublabourOperation by using labourOperation Id
    get_New_SubLabourOperations(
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
            let subLOid = Response.body[LOIndex].id;
            cy.api({
                method: 'GET',
                url: envurl + 'lois/calculationprovision/v1/sub-labour-operations?lopIds=' + subLOid,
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
            }).as("GetnewSubLO");

        });


    }

}

export const subLO = new subLabourOperation();
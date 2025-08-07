class calculateWorkTime {

     //this method is used for CalculateWorkTime for one LO
     getCalculateWorkTimeForOneLO(
        envurl,
        access_token,
        language,
        manufacturer,
        modelCode,
        engines,
        transmissions,
        basenumbers,
        labourOperationNumbers, LOIndex) {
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
           // cy.log('Response.body = ' + JSON.stringify(Response.body[LOIndex].id));
            let LOId = Response.body[LOIndex].id;
            cy.api({
                method: 'GET',
                url: envurl + 'lois/v2/calculateWorkTime?lopIds=' + LOId + '/1',
                headers: {
                    'Authorization': 'Bearer ' + access_token
                },
                failOnStatusCode: false,
                qs: {
                    "manufacturer": manufacturer,
                    "modelCode": modelCode,
                    "engines": engines,
                    "transmissions": transmissions
                }
            }).as("GetcalculateWorkTimeWithOneLO");


        });

    }

       //This method is used for CalculateWorkTime for two LO
       getCalculateWorkTimeForTwoLO(
        envurl,
        access_token,
        language,
        manufacturer,
        modelCode,
        engines,
        transmissions,
        basenumbers,
        labourOperationNumbers, FirstLOIndex, SecondLOIndex) {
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
           // cy.log('Response.body = ' + JSON.stringify(Response.body[FirstLOIndex].id));
           // cy.log('Response.body = ' + JSON.stringify(Response.body[SecondLOIndex].id));

            let oneLOId = Response.body[FirstLOIndex].id;
            let twoLOId = Response.body[SecondLOIndex].id;
            cy.api({
                method: 'GET',
                url: envurl + 'lois/v2/calculateWorkTime?lopIds=' + oneLOId + '/1' + ',' + twoLOId + '/1',
                headers: {
                    'Authorization': 'Bearer ' + access_token
                },
                failOnStatusCode: false,
                qs: {
                    "manufacturer": manufacturer,
                    "modelCode": modelCode,
                    "engines": engines,
                    "transmissions": transmissions
                }
            }).as("GetcalculateWorkTimeWithTwoLO");


        });

    }

    
    //this method is used for CalculateWorkTime for one LO
    getCalculateWorkTimeForOneLOWithFeatures(
        envurl,
        access_token,
        language,
        manufacturer,
        modelCode,
        engines,
        transmissions,
        basenumbers,
        labourOperationNumbers,
        features, LOIndex) {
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
          //  cy.log('Response.body = ' + JSON.stringify(Response.body[LOIndex].id));
            let LOId = Response.body[LOIndex].id;
            cy.api({
                method: 'GET',
                url: envurl + 'lois/v2/calculateWorkTime?lopIds=' + LOId + '/1',
                headers: {
                    'Authorization': 'Bearer ' + access_token
                },
                failOnStatusCode: false,
                qs: {
                    "manufacturer": manufacturer,
                    "modelCode": modelCode,
                    "engines": engines,
                    "transmissions": transmissions,
                    "features": features
                }
            }).as("GetcalculateWorkTimeOfOneLOWithFeatures");
        });

    }

    // CalculatedWorkTime V3
 
     //this method is used for CalculateWorkTime for V3
     calculateWorkTimeV3(
        envurl,
        access_token,
        language,
        manufacturer,
        modelCode,
        engines,
        transmissions,
        basenumbers,
        labourOperationNumbers, LOIndex) {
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
           // cy.log('Response.body = ' + JSON.stringify(Response.body[LOIndex].id));
            let LOId = Response.body[LOIndex].id;
            cy.api({
                method: 'GET',
                url: envurl + 'calculation/v3/calculateWorkTime?lopIds='+ LOId,
                headers: {
                    'Authorization': 'Bearer ' + access_token
                },
                failOnStatusCode: false,
                qs: {
                    "manufacturer": manufacturer,
                    "modelCode": modelCode,
                    "engines": engines,
                    "transmissions": transmissions
                }
            }).as("GetcalculateWorkTimeWithOneLO");
 
 
        });
 
    }

     //This method is used for CalculateWorkTime for Multiple LO
     getCalculateWorkTimeForMultipleLO(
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
        feature,
        LOindex1,
        LOindex2,
        LOindex3) {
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
                "basenumbers": [basenumbers1, basenumbers2, basenumbers3],
                "labourOperationNumbers": [labourOperationNumbers1, labourOperationNumbers2, labourOperationNumbers3],
                "feature": feature
            }
        }).then((Response) => {
           // cy.log('Response.body = ' + JSON.stringify(Response.body[0].id));

            let oneLOId = Response.body[LOindex1].id;
            let twoLOId = Response.body[LOindex2].id;
            let threeLOId = Response.body[LOindex3].id;
            cy.api({
                method: 'GET',
                url: envurl + 'lois/v2/calculateWorkTime?lopIds=' + oneLOId + '/1' + ',' + twoLOId + '/1' + ',' + threeLOId + '/1',
                headers: {
                    'Authorization': 'Bearer ' + access_token
                },
                qs: {
                    "manufacturer": manufacturer,
                    "modelCode": modelCode,
                    "engines": engines,
                    "transmissions": transmissions
                }
            }).as("GetcalculateWorkTimeWithMultipleLO");


        });

    }


}

export const calculateTime = new calculateWorkTime();


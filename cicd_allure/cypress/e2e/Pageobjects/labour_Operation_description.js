class labour_Operation_description {


    //This method is used for get LO Description of all language
    getLOdescription(
        envurl,
        access_token,
        language,
        manufacturer,
        modelCode,
        engines,
        transmissions,
        basenumbers,
        labourOperationNumbers,
        LOindex) {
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
           // cy.log('Response.body = ' + JSON.stringify(Response.body[LOindex].id));
            let LOId = Response.body[LOindex].id;
            cy.api({
                method: 'GET',
                url: envurl + 'lois/v2/labour-operations/' + LOId + '/version/1/descriptions?',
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
            }).as("LOdescription");

        });

    }

     //This method is used for get LO Description of all language (version 3)
     getLOdescriptionForV3(
        envurl,
        access_token,
        language,
        manufacturer,
        modelCode,
        engines,
        transmissions,
        basenumbers,
        labourOperationNumbers,
        LOindex) {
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
            //cy.log('Response.body = ' + JSON.stringify(Response.body[LOindex].id));
            let LOId = Response.body[LOindex].id;
            cy.api({
                method: 'GET',
                url: envurl + 'lois/v3/labour-operations/' + LOId + '/descriptions?',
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
               
            }).as("LOdescriptionForv3");
 
        });
 
    }

       //This method is used for get LO Description of all language
       getLOdescriptionWithFeatures(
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
           // cy.log('Response.body = ' + JSON.stringify(Response.body[LOIndex].id));
            let LOId = Response.body[LOIndex].id;
            cy.api({
                method: 'GET',
                url: envurl + 'lois/v2/labour-operations/' + LOId + '/version/1/descriptions?',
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
            }).as("LOdescriptionWithFeatures");

        });

    }
}

export const LODescription = new labour_Operation_description();
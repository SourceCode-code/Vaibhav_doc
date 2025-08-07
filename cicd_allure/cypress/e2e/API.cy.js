/* 1st approch on same it block */
import { identityKit } from '../e2e/Pageobjects/IdentityKit';

let accesstoken = '';
let LODataList = '';
beforeEach(() => {
  // Call create Access token
  const Token = identityKit.createBaererAccessToken().access_token;
  //cy.log(Token);
  cy.readFile('C:/Vanguard-POC/APOSNFfrontendData/access_token.json').then(function (jsonData) {
    accesstoken = jsonData.currentAccessToken;
    // cy.log('jsonData.currentAccessToken='+access_token)
  })
})

describe('TestSuite Name: call LOIS', () => {

  it('Labour Operation - GET', () => {
    var language = "en-GB"
    var manufacturer = "V"
    var modelCode = "3H735Z"
    var modelYear = "2017"
    var basenumbers = "100130"
    var labourOperationNumbers = "10013019";
    var engines = "DFGA"
    var transmissions = "SWV"

    cy.api({
      method: 'GET',
      url: 'https://api-aposnf-test.vwapps.run/lois/v2/labour-operations',
      headers: {
        'Authorization': 'Bearer ' + accesstoken
      },
      qs: {
        "language": language,
        "manufacturer": manufacturer,
        "modelCode": modelCode,
        "modelYear": modelYear,
        "basenumbers": basenumbers,
        "labourOperationNumbers": labourOperationNumbers,
        "engines": engines,
        "transmissions": transmissions

      }
    }).then((Response) => {
      cy.log('Response.status = ' + JSON.stringify(Response.status));
      cy.log('Response.duration = ' + JSON.stringify(Response.duration));
      cy.log('Response.body = ' + JSON.stringify(Response.body[1].id));
      LODataList = Response.body;
      //let subLOid = Response.body[0].id;


      LODataList.forEach((element, index) => {
        cy.api({
          method: 'GET',
          url: 'https://api-aposnf-test.vwapps.run/lois/v2/labour-operations/' + element.id + '/version/1/sub-labour-operations',
          headers: {
            'Authorization': 'Bearer ' + accesstoken
          },
          qs: {
            "language": language,
            "manufacturer": manufacturer,
            "modelCode": modelCode,
            "engines": engines,
            "transmissions": transmissions

          }
        }).then((subloresponse) => {
          expect(subloresponse.status).to.be.equal(200)
          cy.log(JSON.stringify(subloresponse))
        })

      });
    });
  });
});

/*Ending of first approch  */

/* Start of 2nd approch with different it block*/

import {identityKit } from '../e2e/Pageobjects/IdentityKit';

let access_token = '';
let LOiDataList ='';
beforeEach(() => {
  // Call create Access token
  const Token=identityKit.createBaererAccessToken().access_token;

   //cy.log(Token);
  cy.readFile('C:/Vanguard-POC/APOSNFfrontendData/access_token.json').then (function (jsonData) {

    access_token = jsonData.currentAccessToken;
   // cy.log('jsonData.currentAccessToken='+access_token)
  } ) 
})

 
var laborOperationIDList = []

describe('TestSuite Name: call LOIS', () => {
   

    it('Labour Operation - GET', () => {

      //cy.log('In GET APOSNF_LOIS_QS');
      //cy.log('access_token = \n'+access_token);

      var language="en-GB"
      var manufacturer="V"
      var modelCode="3H735Z"
      var modelYear="2017"
      var basenumbers="304010"
    //  var labourOperationNumbers="30401035";
      var engines="DFGA"
      var transmissions="SWV"
    

    //  cy.log('TC: GET LabourOperations')
    cy.api({
            method: 'GET',
            url: 'https://api-aposnf-test.vwapps.run/lois/v2/labour-operations',
            headers: {
                'Authorization': 'Bearer ' + access_token
            },
            qs: {
                    "language": language, 
                    "manufacturer": manufacturer, 
                    "modelCode": modelCode,
                    "modelYear": modelYear,
                    "basenumbers":basenumbers,
                  //  "labourOperationNumbers":labourOperationNumbers,
                    "engines":engines,
                    "transmissions":transmissions

                  }
            }).then((Response)=>{
                //   cy.log('Response.status = ' + JSON.stringify(Response.status));
                //   cy.log('Response.duration = ' + JSON.stringify(Response.duration));
                //   cy.log('Response.body = ' + JSON.stringify(Response.body[0].id));
                  LOiDataList =Response.body;

            });


    });

    it('Sub-LO - GET', () => {
      //  cy.log('firstele '+ LOiDataList[0].id); 
       // cy.log('secondele '+ LOiDataList[1].id);  
    var language="de-DE"
    var manufacturer="V"
    var modelCode="3H7"
    var engines="DFGA"
    var transmissions="SWV"
    //   for (let itru of LOiDataList) {
    //     debugger;
    //     cy.api({
    //                   method: 'GET',
    //                   url: 'https://api-aposnf-test.vwapps.run/lois/v2/labour-operations/'+itru.id+'/version/1/sub-labour-operations',
    //                   headers: {
    //                       'Authorization': 'Bearer ' + access_token
    //                   },
    //                   qs: {
    //                           "language": language, 
    //                           "manufacturer": manufacturer, 
    //                           "modelCode": modelCode,
    //                           "engines":engines,
    //                           "transmissions":transmissions
          
    //                         }
    //                   }).then((Response)=>{
    //                         cy.log('Response.status = ' + JSON.stringify(Response.status));
    //                         cy.log('Response.duration = ' + JSON.stringify(Response.duration));
    //                         cy.log('Response.body = ' + JSON.stringify(Response.body));
          
    //                   });
        
        
    //   cy.log('anil'+JSON.stringify(itru));
    //  // expect(itru).to.have.property("tags");
    //  // expect("water").to.contain.oneOf(itru.tags);
    // }

    LOiDataList.forEach((element,k) => {  
           cy.log('index Anil '+ k)
           // cy.log('test length'+ JSON.stringify(element));
           cy.api({
                method: 'GET',
                url: 'https://api-aposnf-test.vwapps.run/lois/v2/labour-operations/'+element.id+'/version/1/sub-labour-operations',
                headers: {
                    'Authorization': 'Bearer ' + access_token
                },
                qs: {
                        "language": language, 
                        "manufacturer": manufacturer, 
                        "modelCode": modelCode,
                        "engines":engines,
                        "transmissions":transmissions
    
                      }
                }).then((Response)=>{
                      cy.log('Response.status = ' + JSON.stringify(Response.status));
                      cy.log('Response.duration = ' + JSON.stringify(Response.duration));
                      cy.log('Response.body = ' + JSON.stringify(Response.body));
    
                });

           
            
    });
    
    })

});

/* ending 2nd approch */
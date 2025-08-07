const { decrypt } = require('./cryptoUtils.js'); // Replace with the path to cryptoUtils.js if it's in a different directory

import { env } from "../../cypress/support/env.js";

describe('Login Test', function () {
    it('Logs in to the website', function () {

       // let credentials = env.getCredentials('API');

       let credentials = env.getCredentials('LOISQS');
        
        //cy.log('API responce'+ credentials.APIclientid);
        // Visit login page  
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

        // Decrypt the encrypted username and password from the environment variables
       
       //const username = decrypt(Cypress.env('GRP_USERNAME'));
        //const password = decrypt(Cypress.env('GRP_PASSWORD'));

        //  const APIclientid = decrypt(credentials.APIclientid);
        // const APIclientsecret = decrypt(credentials.APIclientsecret);

        // // Log the values of the decrypted username and password  
        // cy.log('DECRYPTED_USERNAME:', APIclientid)
        // cy.log('DECRYPTED_PASSWORD:', APIclientsecret)

        //Prelive check

        //   const preAPIclientid = decrypt(credentials.LOISPreliveclientid);
        // const preAPIclientsecret = decrypt(credentials.LOISPreliveclientsecret);

        // // // Log the values of the decrypted username and password  
        // cy.log('DECRYPTED_USERNAME:', preAPIclientid)
        // cy.log('DECRYPTED_PASSWORD:', preAPIclientsecret)

        //QS

        const QSclientid = decrypt(credentials.LOISQSlientid);
        const QSclientsecret = decrypt(credentials.LOISQSclientsecret);

        // // Log the values of the decrypted username and password  
        cy.log('DECRYPTED_USERNAME:', QSclientid)
        cy.log('DECRYPTED_PASSWORD:', QSclientsecret)

       
    })
})
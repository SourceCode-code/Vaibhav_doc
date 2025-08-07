
describe('auth with proper credentials', () => {

  const login = (name, password) => {
    cy.session([name, password], () => {
 
      cy.visit('https://aposnf-operational-test.vwapps.run/handshake')
   cy.get('#username').type('VUU5Y3C');
   cy.get('#password').type('qp6WnD4ctc%Z');
   cy.get('#kc-login').click({ force: true })
   cy.get('#otp').type('039578')
   cy.get('#kc-login').click({ force: true });
   cy.visit('https://aposnf-operational-test.vwapps.run/handshake', {
     auth: {
       username: 'aposnf',
       password: 'Wmbn$c%A&!^bmEUAZU&^XoisA3EUmWtu*gp&bcd!',
       
     },
   })
   
   }, {
     validate() {
       cy.log('inside session')
     },
     cacheAcrossSpecs: true,
   })
 }
  it('bypass login', () => {

     // login('VUU5Y3C','qp6WnD4ctc%Z')
   // cy.visit('https://aposnf-test.vwapps.run/CSP/AfterSales/LabourOperationCatalogueView/Show?LANG_UI=de-DE&VIN=WVWZZZ3HZHE703269')
  cy.visit('https://aposnf:test@aposnf-operational-test.vwapps.run/handshake/')
  
 
   
  //  cy.visit('/handshake')
   
  //   cy.url().then((url) => {
  //     cy.log('Current URL is: ' + url)
  //   })

    // cy.visit('https://aposnf-operational-test.vwapps.run/lois/swagger-ui.html')
    // cy.get('#username').type('vuu5y3c');
    // cy.get('#password').type('qp6WnD4ctc%Z');
    // cy.get('#kc-login').click({ force: true })
    // cy.get('#otp').type('267450')
    // cy.get('#kc-login').click({ force: true });
    // cy.visit('https://aposnf-operational-test.vwapps.run/handshake', {
    //   auth: {
    //     username: 'aposnf',
    //     password: 'eqBalyjGjQJYRq6l2IIQ$aMXzzAQJQwxMUf83GO0',
    //   },
    // })

  })
})
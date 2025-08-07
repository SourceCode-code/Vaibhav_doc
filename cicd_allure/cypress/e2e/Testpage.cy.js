
describe('auth with proper credentials', () => {

  beforeEach(() => {
    const login = (name, password) => {
      cy.session([name, password], () => {
  
        cy.visit('https://aposnf-operational-test.vwapps.run/lois/swagger-ui.html')
        cy.get('#username').type('vuu5y3c');
        cy.get('#password').type('qp6WnD4ctc%Z');
        cy.get('#kc-login').click({ force: true })
        cy.get('#otp').type('521228')
        cy.get('#kc-login').click({ force: true });
        cy.visit('https://aposnf-operational-test.vwapps.run/handshake/', {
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
    login('VUU5Y3C', 'qp6WnD4ctc%Z')
  })

 
  it('bypass login', () => {

   
    cy.visit('https://aposnf-operational-test.vwapps.run/handshake/', {
      auth: {
        username: 'aposnf',
        password: 'Wmbn$c%A&!^bmEUAZU&^XoisA3EUmWtu*gp&bcd!',
      },
    })

    cy.visit('https://aposnf-test.vwapps.run/CSP/AfterSales/LabourOperationCatalogueView/Show?LANG_UI=en-GB&VIN=WVWZZZ3HZHE703269')
  })


  it('bypass login 2', () => {

    cy.visit('https://aposnf-operational-test.vwapps.run/handshake/', {
      auth: {
        username: 'aposnf',
        password: 'Wmbn$c%A&!^bmEUAZU&^XoisA3EUmWtu*gp&bcd!',
      },
    })

    cy.visit('https://aposnf-test.vwapps.run/CSP/AfterSales/LabourOperationCatalogueView/Show?LANG_UI=en-GB&VIN=WVWZZZ3HZHE703269')
  })

})
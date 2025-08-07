
import "cypress-iframe";
import 'cypress-map';

let LOCAL_STORAGE_MEMORY = {};


Cypress.Commands.add("saveLocalStorage", () => {
    Object.keys(localStorage).forEach(key => {
        LOCAL_STORAGE_MEMORY[key] = localStorage[key];
    });
});

Cypress.Commands.add("restoreLocalStorage", () => {
    Object.keys(LOCAL_STORAGE_MEMORY).forEach(key => {
        localStorage.setItem(key, LOCAL_STORAGE_MEMORY[key]);
    });
});

Cypress.Commands.add('CookiesPreserve', () => {
    cy.preserveCookieOnce('APOS_NF_HANDSHAKE_PARAMETER', 'vehicle_data', 'authToken', 'url_params', 'tile_view', 'device_detection', 'x-session-0', 'x-session-1');
})

Cypress.Commands.add('ClearSession', () => {
  console.log('ani hit')
    cy.visit('https://aposnf-operational-test.vwapps.run/handshake/', {
        onBeforeLoad: (win) => {
            win.sessionStorage.clear();
        }
    })
})

Cypress.Commands.add("dragTo", { prevSubject: "element" }, (subject, targetEl) => {
    const dataTransfer = new DataTransfer();
    cy.get(subject).trigger('dragstart', {
        dataTransfer
    }, { force: true });
    cy.get(targetEl).trigger('drop', {
        dataTransfer
    }, { force: true })
}
);


Cypress.Commands.add('GRPLogin', (username, password) => {
    cy.visit("https://grp-prelive.volkswagenag.com/")
   // cy.visit('https://grp-prelive.volkswagenag.com/isam/sps/authsvc/policy/grpuidpw?Target=https://grp-prelive.volkswagenag.com/isam/sps/globalb2xpl/saml20/logininitial%3FRequestBinding%3DHTTPPost%26PartnerId%3Dhttps%3A//grp-prelive.global.volkswagenag.com/isam/sps/spglobal/saml20%26Target%3Dhttps%3A//grp-prelive.global.volkswagenag.com/web/module/logintrigger')
    cy.get('#username').should('be.visible').type(username, { log: false })
    cy.get('#password').should('be.visible').type(password, { log: false })
    cy.get('div.text-center>button.btn--primary').contains('LOGIN').should('be.enabled').click({ force: true })


    //cy.get('#passwordTab > form > :nth-child(4) > .btn').should('be.enabled').click()
})
Cypress.Commands.add("GRP_Context", (context) => {
    cy.get('li[id="mcontext"]').click({ force: true });
    cy.contains(context).click({ force: true });
});

// Cypress.Commands.add("goToApplication", (Application) => {
//     cy.get('div[class="app-box-title"]')
//         .contains(Application)
//         .parents('div[class="app-box-container "]')
//         .children("a")
//         .click({ force: true });
//         cy.url().then((url) => {
//             if (url.includes("volkswagenag.com")) {
//                 cy.wait(5000)
//                 cy.get('button[tkey="login_form-button-totplogin"]', { timeout: 2000 }).click();
//                 let credentials = env.getCredentials('Eng');
//                 let decodedSecret = crypt.decode(credentials.secret);
//                 cy.task("generateToken", decodedSecret, { log: false }).then(
//                     (token) => {
//                         cy.log(token);
//                         cy.get('#otp').should('be.visible').type(token, { log: false })
//                         cy.get('button[tkey="totp_button_verify"]').click({ force: true })
//                     }
    
//                 );
//             }
//         });
// });

Cypress.Commands.add('iframeLoaded', { prevSubject: 'element' }, ($iframe) => {
    const contentWindow = $iframe.prop('contentWindow')
    return new Promise(resolve => {
        if (
            contentWindow &&
            contentWindow.document.readyState === 'complete'
        ) {
            resolve(contentWindow)
        } else {
            $iframe.on('load', () => {
                resolve(contentWindow)
            })
        }
    })
})



//Iframe
//Anil
// Cypress.Commands.add('Iframe', (Iframe_class, document) => {
//     cy.wait(1000)
//     cy.get(Iframe_class)
//         .iframeLoaded()
//         .its(document)
// })

Cypress.Commands.add('getInDocument', { prevSubject: 'document' },
    (document, selector) => Cypress.$(selector, document)
)
// Check Disclaimer
Cypress.Commands.add("Disclaimer", () => {
    cy.get("body").then(($body) => {
      if (
        $body.find(
          'iframe[src="/elsaproqs/elsaweb/html/screens/en-GB/au/confirm.htm"]'
        ).length > 0
      ) {
        cy.log("Disclaimer active");
        cy.wait(1000);
        cy.get("iframe").scrollTo("bottom", { ensureScrollable: false });
        cy.wait(1000);
        cy.get("#btnOk").should("be.enabled").click();
      } else {
        cy.log("Disclaimer inactive or not found!");
      }
    });
  });
  //opens the elsaPro main page
Cypress.Commands.add("navigateToElsa", () => {
    cy.url().then((url) => {
      if(url.includes("volkswagenag.com")) {
        cy.visit(`https://grp-prelive.volkswagenag.com/${Cypress.env("appUrl")}/elsaweb/ctr/elsaFs?disclaimerConfirmed=true`);
      } else {
        cy.visit(`https://grp-prelive.cpn.vwg/${Cypress.env("appUrl")}/elsaweb/ctr/elsaFs?disclaimerConfirmed=true`);
      }
    })
  });
  
// Cypress.Commands.add('SearchVIN', (VIN) => {

//     cy.get('button[id="infomedia.button.vehicle.identification"]').should('be.enabled').click({ force: true })

//     cy.Iframe('#mainFs', 'document').getInDocument('input[name="vin"]').type(VIN)
//     cy.Iframe('#mainFs', 'document').getInDocument('input[value=Send]').should('be.enabled').click({ force: true })
//     cy.wait(1000)
//     cy.Iframe('#mainFs', 'document').getInDocument('td[class="boxText"]').contains("The following data is available for this vehicle:")
//     cy.Iframe('#mainFs', 'document').getInDocument('button[class="boxButton"]').click({ force: true })
//     cy.Iframe('#mainFs', 'document').getInDocument('input[id="elfi.button.submit"]').should('be.enabled').click({ force: true })
//     cy.wait(1000)

//     cy.Iframe('#mainFs', 'document').getInDocument('input[id="jobDetailsJobId"]').invoke('attr', 'value').then(transactionId =>
//         cy.log('transactionId : ', transactionId)
//     );
//     cy.wait(1000)
// })

//iframe Benazeer
//Iframe
Cypress.Commands.add("Iframe", (Iframe_class, document) => {
    cy.wait(1000);
    cy.get(Iframe_class).iframeLoaded().its(document);
  });
  
  //Nested Iframes
  Cypress.Commands.add("pbframe", { prevSubject: "element" }, ($iframe) => {
    return new Cypress.Promise((resolve) => {
      $iframe.ready(function () {
        resolve($iframe.contents().find("body"));
      });
    });
  });

  

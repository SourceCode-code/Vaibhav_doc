import { env } from "../../support/env";
import { crypt } from "../../support/encryption";

class navigationToUrl {

  mainIframe = "#mainFs";
  htmlDocument = "document";
  finTextfield = 'input[name="vin"]';
  sendButton = 'input[id="elfi.button.vin"]';
  okButton = 'input[value="OK"]';
  messageBoxOkButton = 'button[id="message.box.button1"]';
  searchOfMenuitem = ":nth-child(2) > .parentmenu";
  messageBox = 'div[id="messageBoxDiv"]';
  searchRefMediaOfMenuItem = "#searchtable_search";
  searchRefMediaOfMenuItem2 = "a#searchtable_searchjob";
  tableHeader = 'table#tabbedViewTable tbody tr';
  shoppingBasketTable = "table#transaction-overview-content-table > tbody";
  userNameTxtfield = "#username";
  passwordTxtfield = "#password";
  pageTitle = 'div span[tkey="login_title"]';

    // this method navigates to the baseURL in config.js
    navigateToBaseUrl() {
      let baseURL = Cypress.env("baseURL");
      cy.visit(baseURL);
      cy.get(this.pageTitle)
        .should("be.visible")
        .and("contain.text", "Group Retail Portal", { timeout: 5000 });
      cy.log("Visited the grp-prelive website");
    }


  // Click on specific Application
  // this should be used directly after the log in
  // input app is a string and should be the title of the application
  // type is a string and should either "Eng","Deu", "AEng", "ADeu" depending on the user which should be used
  goToApplication(Application) {
    cy.get('div[class="app-box-title"]')
      .contains(Application)
      .parents('div[class="app-box-container "]')
      .children("a")
      .click({ force: true });
    cy.url().then((url) => {
      if (url.includes("volkswagenag.com")) {
        cy.wait(5000)
        cy.get('button[tkey="login_form-button-totplogin"]', { timeout: 2000 }).click();
        let credentials = env.getCredentials('Eng');
        let decodedSecret = crypt.decode(credentials.secret);
        cy.task("generateToken", decodedSecret, { log: false }).then(
          (token) => {
            cy.log(token);
            cy.get('#otp').should('be.visible').type(token, { log: false })
            cy.get('button[tkey="totp_button_verify"]').click({ force: true })
          }

        );
      }
    });
  }
  // this method logs in the user
  loginWithCredentials() {
  
    cy.get(this.userNameTxtfield)
      .eq(0)
      .type(Cypress.env("grpUser"), { log: false });
    cy.get(this.passwordTxtfield).type(Cypress.env("grpPassword"), { log: false });
    cy.contains("LOGIN").click({ force: true });
    cy.get("div.logo").should("be.visible", { timeout: 10000 });
    cy.log("logged in with credentials on grp-prelive");
  }

  //Click on Vehicle Identification Button on GRP homePage
  clickBtnOnHeader() {

    cy.get('button[id="infomedia.button.vehicle.identification"]')
      .should('be.enabled').click({ force: true });

  }
  //Click on Package Catalouge Button on GRP homePage
  clickPackageCatalougeBtn(){
  cy.get('button[id="infomedia.button.PACKCAT"]')
  .should('be.enabled').click({ force: true });
}
  // this method writes into the "VIN" textfield
  writeFINTextfield(FIN) {
    cy.Iframe(this.mainIframe, this.htmlDocument)
      .getInDocument(this.finTextfield)
      .type(FIN)
      .should("have.value", FIN);
    cy.log("Have written the VIN in 'Vehicle identification'");
  }

  // this method clicks on the "Send" button
  clickSendButton() {
    cy.Iframe(this.mainIframe, this.htmlDocument)
      .getInDocument(this.sendButton)
      .should("be.enabled", { timeout: 4000 })
      .click();
    cy.log("Clicked on 'Vehicle identification' send Button");
  }
  // this method writes in FIN textfield and clicks send button
  // input is a string
  writeFinAndClickSendButton(FIN) {
    this.writeFINTextfield(FIN);
    this.clickSendButton();
  }

  // this method clicks on the "Ok" button
  clickOKButton() {
    cy.Iframe(this.mainIframe, this.htmlDocument)
      .getInDocument(this.okButton)
      .should("be.enabled", { timeout: 2000 })
      .click();
    cy.wait(1000);
    cy.log("Clicked on Ok Button in 'Vehicle identification'");
  }

  // this method clicks on the Ok button on a messagebox
  clickMessageBoxOkButton() {
    cy.wait(1000)
    return new Promise((resolve, reject) => {
      /// here if  ele exists or not
      cy.Iframe(this.mainIframe, this.htmlDocument)
        .getInDocument(this.messageBoxOkButton)
        .its("length")
        .then((res) => {
          if (res > 0) {
            cy.Iframe(this.mainIframe, this.htmlDocument)
              .getInDocument(this.messageBoxOkButton)
              .click();
            cy.log("Clicked Ok Button on messagebox");
            resolve();
          } else {
            reject();
          }
        });
    });
  }

  // this method clicks on a menu and then click on a menu item
  // inputs are strings
  // menuName is the menu name on header, menuItemName is name of the menu item
  clickOnMenuAndMenuItems(menuName, menuItemName) {
    cy.get(this.searchOfMenuitem)
      .contains(menuName)
      .click()
      .then(() => {
        cy.wait(2000);
        cy.get(this.searchRefMediaOfMenuItem2).contains(menuItemName).trigger("click");
        cy.get(this.searchRefMediaOfMenuItem2).contains(menuItemName).trigger("click");
        cy.log("✅clicked on menu item " + menuItemName);
      });
  }

  //this function will open APOSNF window
  openAposNfWindow(){
    cy.wait(3000)
    cy.intercept('GET', 'https://grp-prelive.volkswagenag.com/elsaproqs/elsaweb/ctr/nv/viewModule?moduleKey=LO').as('url');
    cy.get('button[id="infomedia.button.LO"]').should('be.enabled').click({ force: true });
   
     cy.wait('@url').then((urlmake) => {
         cy.log(JSON.stringify(urlmake.response))
        const urlRegex = /window\.open\('(.+?)'/;
        const match = urlRegex.exec(urlmake.response.body);
        const url = match ? match[1] : null;
        cy.log(url);
        cy.visit(url);
    })
  }

    // this method verifies that the messagebox does not exist anymore
    verifyMessageBoxDoesNotExist() {
      cy.Iframe(this.mainIframe, this.htmlDocument)
        .getInDocument(this.messageBox)
        .find(this.messageBoxOkButton)
        .click({force:true});
      cy.log("Error OK");
    }

     
    // search tab, verify class inactive, click the tab and verify class active in table "Ergebnisliste" on page bottom
    // input is a string
    // input should be the txt inside the tab
    clickResultTableTab(tab) {
      cy.wait(1000);
      cy.get(this.mainIframe)
          .pbframe()    
          .find(this.tableHeader)
          .contains(tab)
          .should("exist").then(($tab) => {
              if($tab.hasClass("tab-inactive")) {
                  $tab.click()
              }
          })
          cy.wait(1000);
          cy.get(this.mainIframe)
              .pbframe()   
              .find(this.tableHeader)
              .contains(tab)
              .should("be.visible")
              .and("have.class", "tab-active");
  }
  //verify the content of Shopping basket tab of Result page GRP at home page 
  verifyShoppingBasketContent(text) {
    cy.wait(5000)
    cy.get(this.mainIframe)
        .pbframe()
        .find(this.tableHeader)
        .find(this.shoppingBasketTable)
        .find('td')
        .should('be.visible')
        .should('contain',text);
    cy.log("Verify Shopping basket ");

}
}
export const navigation = new navigationToUrl();
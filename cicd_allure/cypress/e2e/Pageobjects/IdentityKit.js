


class IdentityKit {
    access_token = '';
    constructor() {
        this.access_token = '';
    }

    //This method is used for get Bearer  Token
    createBaererAccessToken() {

      

        cy.request({
            method: 'POST',
            url: 'https://identity-sandbox.vwgroup.io/oidc/v1/token',
            form: true,
            header: 'Content-Type:application/x-www-form-urlencoded',
            body: {
                client_id: 'a2a4c597-c426-4506-9fde-8a3bd2f62fe3@apps_vw-dilab_com',
                client_secret: '839ac7120ac33a4bd586e2f923713021fe4f2b451de3f4ec41b0a9e4ffa33fe2',
                "grant_type": "client_credentials"
            }
        }).then(response => {
            this.access_token = response.body.access_token;
            cy.task('setAccesstoken', this.access_token, { log: false });
        })

        return this;
    }

}

export const identityKit = new IdentityKit();
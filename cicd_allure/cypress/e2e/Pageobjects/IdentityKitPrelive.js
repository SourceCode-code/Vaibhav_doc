


class IdentityKitPrelive {
    access_token = '';
    constructor() {
        this.access_token = '';
    }

    //This method is used for get Bearer  Token
    createBaererAccessToken() {

        
        cy.request({
            method: 'POST',
            url: 'https://identity.vwgroup.io/oidc/v1/token',
            form: true,
            header: 'Content-Type:application/x-www-form-urlencoded',
            body: {
                client_id:'35aefd8f-718e-4f3e-876b-d53191fd198e@apps_vw-dilab_com',
                client_secret:'f64a9078baa1155243d4f264a32c246217fb574e883ed58d4735a2ef4e279e09',
                "grant_type": "client_credentials"
            }
        }).then(response => {
            this.access_token = response.body.access_token;
            cy.task('setAccesstoken', this.access_token, { log: false });
        })

        return this;
    }

}

export const IdentityKitprelive = new IdentityKitPrelive();
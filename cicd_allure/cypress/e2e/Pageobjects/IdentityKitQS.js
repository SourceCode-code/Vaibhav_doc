

class IdentityKitQS {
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
                client_id: 'abd5c22c-4ec4-4aec-8eeb-1c0ae268e3c8@apps_vw-dilab_com',
                client_secret: '27c63d02922986ee1c7be95787dd9e65ac53a751578a47cd84fa0e5e8365dd22',
                "grant_type": "client_credentials"
            }
        }).then(response => {
            this.access_token = response.body.access_token;
            cy.task('setAccesstoken', this.access_token, { log: false });
        })

        return this;
    }

}

export const IdentityKitQSenv = new IdentityKitQS();
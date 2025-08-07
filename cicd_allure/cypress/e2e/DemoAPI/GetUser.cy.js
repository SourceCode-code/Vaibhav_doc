describe('API Automation Using Cypress', () => {

    it('Get-User', () => {

        cy.api({
            method: 'GET',
            url: 'https://gorest.co.in/public/v2/users',
            headers: {
                Authorization: 'Bearer 77b4208e53d86b6372a7b3d08bc2341873230cdcd0e1c3bf5bedcb8708127535'
            }
        }).then((responce) => {
           
            //object into json
            cy.log(responce)
            expect(responce.status).to.equal(200)
            expect(responce.statusText).to.equal("OK")
        })
    })

    it('Get USer1', () => {

        cy.api({
            method: 'GET',
            url: 'https://gorest.co.in/public/v2/users/5710540',
            headers: {
                Authorization: 'Bearer 77b4208e53d86b6372a7b3d08bc2341873230cdcd0e1c3bf5bedcb8708127535'
            }

        }).then((responce) => {
            
            cy.log(responce)
            expect(responce.status).to.equal(200)
            expect(responce.body.id).to.equal(5710540)
        })
    })

    it('invaild-Wrong-Endpoit', () => {

        cy.api({
            method: 'GET',
            url: 'https://gorest.co.in/public/v2/user',
            headers: {
                Authorization: 'Bearer 77b4208e53d86b6372a7b3d08bc2341873230cdcd0e1c3bf5bedcb8708127535'
            },
            failOnStatusCode: false
        }).then((responce) => {
            expect(responce.status).to.equal(404)

        })
    })

    it.only(' invaild-user', () => {

        cy.api({
            method: 'GET',
            url: 'https://gorest.co.in/public/v2/users/1456',
            headers: {
                Authorization: 'Bearer 77b4208e53d86b6372a7b3d08bc2341873230cdcd0e1c3bf5bedcb8708127535'

            },
            failOnStatusCode: false

        }).then((responce) => {
           
            expect(responce.status).to.equal(404)

        })
    })
})
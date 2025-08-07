import updateUSers from '../../config/users-update.json';
import users from '../../config/payload.json';
describe('API Automation Using Cypress-put-requset', () => {

    function generateRandomEmail() {
        const randomString = Math.random().toString(36).substring(2, 10)
        const email = randomString + "@dispostable.com"
        return email
    }

    it.skip(' PUT CALL USing values', () => {

        cy.api({
            method: 'PUT',
            url: 'https://gorest.co.in/public/v2/users/5819420',
            headers: {
                Authorization: 'Bearer 77b4208e53d86b6372a7b3d08bc2341873230cdcd0e1c3bf5bedcb8708127535'
            },
            body: {
                "name": "putusertwo",
                "email": "putusertwo23@stroman-rowe.test"
            }
        }).then((response) => {

            expect(response.status).to.be.equal(200)
            expect(response.body).has.property("name", "putusertwo")
        })


    })

    it.skip(' PUT CALL USing JSON', () => {
        cy.fixture('payload-put-users').then((payload) => {
            cy.api({

                method: 'PUT',
                url: 'https://gorest.co.in/public/v2/users/5819420',
                headers: {

                    Authorization: 'Bearer 77b4208e53d86b6372a7b3d08bc2341873230cdcd0e1c3bf5bedcb8708127535'
                },
                body: payload
            }).then((response) => {

                expect(response.status).to.be.equal(200)
                expect(response.body).has.property("name", "Cypresstodayputuser")
            })

        })


    })

    it(' End to End Flow', () => {

        users.email = "randoomm902ab@dispostable.com"
        cy.api({
            method: 'POST',
            url: 'https://gorest.co.in/public/v2/users',
            headers: {

                Authorization: 'Bearer 77b4208e53d86b6372a7b3d08bc2341873230cdcd0e1c3bf5bedcb8708127535'
            },
            body: users
        }).then((response) => {
            let id = response.body.id
            cy.api({
                method: 'PUT',
                url: 'https://gorest.co.in/public/v2/users/' + id,
                headers: {

                    Authorization: 'Bearer 77b4208e53d86b6372a7b3d08bc2341873230cdcd0e1c3bf5bedcb8708127535'
                },
                body: updateUSers
            })
            .then((response)=>{
                expect(response.status).to.be.equal(200)
            })
            cy.api({
                method:'GET',
                url: 'https://gorest.co.in/public/v2/users/' + id,
                headers: {

                    Authorization: 'Bearer 77b4208e53d86b6372a7b3d08bc2341873230cdcd0e1c3bf5bedcb8708127535'
                },
            })
            .then((response)=>{
                expect(response.status).to.be.equal(200)
                expect(response.body).has.property('name', updateUSers.name)
            })

        })


    })




})
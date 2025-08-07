 import payload from '../../config/payload.json';
describe('API Automation Using Cypress-Post-requset', () => {

    function generateRandomEmail() {
        const randomString = Math.random().toString(36).substring(2, 10)
        const email = randomString + "@dispostable.com"
        return email
    }

    it('Post-User', () => {

        cy.api({
            method: 'POST',
            url: 'https://gorest.co.in/public/v2/users',
            headers: {
                Authorization: 'Bearer 77b4208e53d86b6372a7b3d08bc2341873230cdcd0e1c3bf5bedcb8708127535'
            },
            body: {
                "name": "DemoCompany",
                "email": "Demo123@stroman-rowe.test",
                "gender": "male",
                "status": "active"

            }

        }).then((responce) => {

            expect(responce.status).to.equal(201)
            expect(responce.body).has.property("name", "DemoCompany")
            expect(responce.body).has.property("gender", "male")
            expect(responce.body).has.property("status", "active")
            expect(responce.body).has.property( "email", "Demo123@stroman-rowe.test")

            expect(responce.body.name).to.equal('DemoCompany');
            expect(responce.body.email).to.equal('Demo123@stroman-rowe.test');

            expect(responce.body.id).to.not.null;


        })
    })

    it(' POST CALL - JSON', () => {
        let emailAddress = generateRandomEmail()
        let payload = {
            "name": "AB Test 01",
            "email": emailAddress,
            "gender": "female",
            "status": "active"
        }

        cy.log(" **** EMail ***** " + emailAddress)
        cy.api({
            method: 'POST',
            url: 'https://gorest.co.in/public/v2/users',
            headers: {

                Authorization: 'Bearer 96096fd0358d8c24b76ba3e3e415aae7102a4452fdf0ad819c070462c474b70b'
            },
            body: payload

        }).then((response) => {
            expect(response.status).to.equal(201)
            expect(response.body).has.property("name", "AB Test 01")
            expect(response.body).has.property("gender", "female")
            expect(response.body).has.property("status", "active")
            expect(response.body.id).to.not.be.null
        })


    })

    it(' POST CALL - Fixtures', () => {
        cy.fixture('users').then((responseObject) => {
            responseObject.email = generateRandomEmail()

            cy.api({
                method: 'POST',
                url: 'https://gorest.co.in/public/v2/users',
                headers: {

                    Authorization: 'Bearer 96096fd0358d8c24b76ba3e3e415aae7102a4452fdf0ad819c070462c474b70b'
                },
                body: responseObject

            }).then((response) => {
                expect(response.status).to.equal(201)
                expect(response.body).has.property("name", "AB Test 01")
                expect(response.body).has.property("gender", "female")
                expect(response.body).has.property("status", "active")
                expect(response.body.id).to.not.be.null
            })

        })

    })

    it.only(' POST CALL - Config JSON ', () => {
        payload.email = generateRandomEmail()
        cy.api({
            method: 'POST',
            url: 'https://gorest.co.in/public/v2/users',
            headers: {

                Authorization: 'Bearer 96096fd0358d8c24b76ba3e3e415aae7102a4452fdf0ad819c070462c474b70b'
            },
            body: payload

        }).then((response) => {
            expect(response.status).to.equal(201)
            expect(response.body).has.property("name", "AB Test 01")
            expect(response.body).has.property("gender", "female")
            expect(response.body).has.property("status", "active")
            expect(response.body.id).to.not.be.null

            let id = response.body.id

            cy.api({

                method: 'GET',
                url: 'https://gorest.co.in/public/v2/users/' + id,
                headers: {

                    Authorization: 'Bearer 96096fd0358d8c24b76ba3e3e415aae7102a4452fdf0ad819c070462c474b70b'
                }

            })
                .then((response) => {
                    expect(response.status).to.be.equal(200)
                    expect(response.body).has.property("name", "AB Test 01")
                    expect(response.body).has.property("gender", "female")
                    expect(response.body).has.property("status", "active")
                    expect(response.body.id).to.not.be.null

                })


        })
    })


})
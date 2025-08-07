
describe('Smiple API intercept',()=>{

    it('intercept 1',()=>{

        cy.visit('https://dummyapi.io/explorer')

        cy.intercept('/data/v1/post/60d21af267d0d8992e610b8d/comment?limit=10').as('comments')

        cy.contains('Comments List').click({force:true})

        cy.wait('@comments').then(intercept=>{
            //cy.log(intercept.response.body.total);
           
            expect(intercept.response.body.limit,"verify limit").equal(10)
            expect(intercept.response.body.total,'verifytotal').equal(2)
        })
    })


    it.only('Mock responce',()=>{

        cy.visit('https://dummyapi.io/explorer')

        cy.intercept('GET','/data/v1/post/60d21af267d0d8992e610b8d/comment?limit=10',{limit:20, Name:'Testing Mock', calss:"today",API:'intercept'}).as('commentsmock')

        cy.contains('Comments List').click({force:true})

        cy.wait('@commentsmock').then(intercept=>{

            expect(intercept.response.body.limit).equal(20)

            expect(intercept.response.body.Name).equal('Testing Mock')
            expect(intercept.response.body.calss).equal('today')
            expect(intercept.response.body.API).equal('intercept')
        })
    })
})
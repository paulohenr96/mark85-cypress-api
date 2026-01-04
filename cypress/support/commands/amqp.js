Cypress.Commands.add('purgeQueueMessages',()=>
    cy.api({
        url:Cypress.env('amqpHost')+'/tasks/contents',
        method:'DELETE',
        headers:{
            authorization: Cypress.env('amqpToken')
        },
        failOnStatusCode:false
    }).then(response=>{
        return response;
    })
)

Cypress.Commands.add('getMessageQueue',()=>{


    cy.api({
            url:Cypress.env('amqpHost')+'/tasks/get',
            method:'POST',
            body:{
                count: 1,
                ack_mode: 'reject_requeue_true',
                encoding: 'auto',
                truncate: 50000
            },
            headers:{
                authorization:Cypress.env('amqpToken')
            },
            failOnStatusCode:false
        }).then(response=>{
            return response;
    })


})
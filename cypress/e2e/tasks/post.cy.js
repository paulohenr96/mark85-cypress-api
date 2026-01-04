describe('POST /tasks', () => {


    beforeEach(function () {
        cy.fixture('tasks/post').then(function (tasks) {
            this.tasks = tasks;
        })
    })

    context.only('register a new task', function () {
        before(function () {
            cy.purgeQueueMessages().then(response=>{
                expect(response.status).to.eq(204)
            })
        })

        it('post task', function () {

            const { user, task } = this.tasks.create

            cy.task('removeUser', user)
            cy.postUser(user)

            cy.postSessions(user).then(response => {

                cy.task('removeTask', task.name, user.email)


                let token = response.body.token;



                cy.postTask(task, token)
                    .then(r => {
                        expect(r.status).to.eq(201)
                        expect(r.body.name).to.eq(task.name)
                        expect(r.body.tags).to.eql(task.tags)
                        expect(r.body.is_done).to.be.false
                        expect(r.body.user).to.eq(response.body.user._id)
                        expect(r.body._id.length).to.eq(24)
                    })


            })


        })

        after(function () {
            const { user, task } = this.tasks.create

            cy.wait(5000)
            cy.getMessageQueue()
                .then(response=>{
                    expect(response.status).to.eq(200)
                    expect(response.body[0].payload).to.include(user.name.split(' ')[0])
                    expect(response.body[0].payload).to.include(task.name)
                    expect(response.body[0].payload).to.include(user.email)
                })
        })
    })
  



    it('duplicated task', function () {

        const { user, task } = this.tasks.dup

        cy.task('removeUser', user)
        cy.postUser(user)

        cy.postSessions(user).then(response => {

            cy.task('removeTask', task.name, user.email)

            let token = response.body.token;
            cy.postTask(task, token);




            cy.postTask(task, token).then(r => {
                expect(r.status).to.eq(409)
                expect(r.body.message).to.eq('Duplicated task!')

            })


        })


    })
})
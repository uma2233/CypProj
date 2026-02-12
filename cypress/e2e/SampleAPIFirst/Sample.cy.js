//###   JIRA Description  =  Sample ###
//###   Author            = Uma ###
//###   Date Modified     = Jan-2026  ###

describe("API - sample ", function(){
        
    // Variable Declaration
    var body;
    var url;
    //var username;
    //var password;

    //const key = ["ESB-208008"]; //story card
    //let testCards;
    //let testCardsWithResults = new Map();
    
    // Pre-requisite data
    beforeEach(function(){

        // Read URL from master excel sheet
        cy.fixture("urlData/url.json").then((url) => {
            this.url = url.environment.model.url;
        })

        /* cy.fixture("urlData/env.json").then((env) => {
            this.env = env;
        })
 */
        // Fetching auth data
        /* cy.readFile("cypress/fixtures/authInfo/AuthData/Auth.json").then(function(authData) {
            this.authData = authData.Model;
            username=this.authData.username;
            password=this.authData.password;
        })
 */
        // Fetching request data
      /*   cy.readFile("cypress/integration/ESB_Migration/Digital/SYSTEM/gi-docusign-sys/Request/Current/REQ_gi_docusign_sys.json").then(function(body) {
            this.body = body; 
        }) */

        // Fetching expected response data
        cy.readFile("cypress/e2e/SampleAPIFirst/Response/Res_Sample.json").then(function(expectedResponse) {
            this.expectedResponse = expectedResponse;
        })
        //JIRA integration
       /*  cy.fixture("JiraParameters/JiraParameter.json").then((para) => {
            this.status=para.JIRA_INTEGRATION;
            this.testplan = para.TEST_PLAN;
    }) */
    
    })

     // GET Request - Check MDL up
     it("TC001_Sample_GET_mdl_up", { tags: ['SmokeTest']}, function(){
        cy.request({
            method:"GET", 
            failOnStatusCode: false,
            url: this.url, 
            //auth: {username: username, password: password}
        }).then((response) => {
            
            // Get current date and time
            const now = new Date();
            const formattedDateTime = now.toISOString().replace(/[:.]/g, '-'); // Format date and time

            // Custom function to write response
            cy.writeResponse(
            "cypress/e2e/SampleAPIFirst/Response", `A_RES_gi_docusign_sys/TC001_${formattedDateTime}.json`, response.body);
            
            // Response Assertions
            expect(response.status).to.equal(this.expectedResponse.TC001.status);   
            //expect(response.body).to.equal(this.expectedResponse.TC001.response);
    
        });
        //this.testCards = ["ESB-195929", "ESB-195930"]
     })
})



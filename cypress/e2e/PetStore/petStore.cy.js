//###   JIRA Description  =  GoRrest###
//###   Author            = Uma ###
//###   Date Modified     = Jan-2026  ###

describe("API - petStore ", function(){
        
    // Variable Declaration
    var body;
    
    
    // Pre-requisite data
    beforeEach(function(){

        // Read URL from master excel sheet
        cy.fixture("urlData/url.json").then((url) => {
            this.url = url.environment.modelPEtStore.url;
        })
    // Fetching request  data
    cy.readFile("cypress/e2e/PetStore/Request/petstoreReq.json").then(function(body) {
            this.body = body;
        })

        // Fetching expected response data
        cy.readFile("cypress/e2e/PetStore/Response/E_Res_petstore.json").then(function(expectedResponse) {
            this.expectedResponse = expectedResponse;
        })
       
    
    })

     
    // POST Request - Check MDL up
     it("TC002_GoRest_POSt", function()
        {
            const requestBody = {
                
  "id": 0,
  "category": {
    "id": 0,
    "name": "string"
  },
  "name": "Fiyona11",
  "photoUrls": [
    "string"
  ],
  "tags": [
    {
      "id": 0,
      "name": "string"
    }
  ],
  "status": "available"
};
        cy.request({
            method:"POST", 
            failOnStatusCode: false,
            url: this.url,          //auth: {username: username, password: password}
            body: requestBody
        }).then((response) => {
            
            // Get current date and time
            const now = new Date();
            const formattedDateTime = now.toISOString().replace(/[:.]/g, '-'); // Format date and time

            // Custom function to write response
            cy.writeResponse(
            "cypress/e2e/PetStore/Response", `A_RES_petstoreTC002_${formattedDateTime}.json`, response.body);
            
            // Response Assertions
            expect(response.status).to.equal(this.expectedResponse.TC002.status);   
            //expect(response.body).to.equal(this.expectedResponse.TC001.response);
    
        })
      
    }),
    // POST Request - using req json file
     it("TC003_GoRest_POSt", function()
        {
        
        cy.request({
            method:"POST", 
            failOnStatusCode: false,
            url: this.url,          //auth: {username: username, password: password}
            body: this.body.TC003
        }).then((response) => {
            
            // Get current date and time
            const now = new Date();
            const formattedDateTime = now.toISOString().replace(/[:.]/g, '-'); // Format date an    d time

            // Custom function to write response
            cy.writeResponse(
            "cypress/e2e/PetStore/Response", `A_RES_petstoreTC003_${formattedDateTime}.json`, response.body);
            
            // Response Assertions
            expect(response.status).to.equal(this.expectedResponse.TC002.status);   
            //expect(JSON.stringify(response.body)).to.equal(JSON.stringify(this.expectedResponse.TC002.response));
             expect(JSON.stringify(response.body.id)).to.equal(JSON.stringify(this.expectedResponse.TC002.response.id));
            //expect(response.body).to.equal(this.expectedResponse.TC001.response);
    
        })
      
    })
})
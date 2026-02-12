//###   JIRA Description  =  GoRrest###
//###   Author            = Uma ###
//###   Date Modified     = Jan-2026  ###

describe("API - petStore ", function(){
        
    // Variable Declaration
    var body;
    let userId =null;
    
    
    // Pre-requisite data
    beforeEach(function(){

        // Read URL from master excel sheet
        cy.fixture("urlData/url.json").then((url) => {
            this.url = url.environment.modelPEtStoreGet.url;
        })
    // Fetching request  data
  /*   cy.readFile("cypress/e2e/ChainingToken&ID/Request/petstoreReq.json").then(function(body) {
            this.body = body;
        }) */

        // Fetching expected response data
        cy.readFile("cypress/e2e/PetStore/Response/E_Res_petstore.json").then(function(expectedResponse) {
            this.expectedResponse = expectedResponse;
        })
       
    
    })
    before("generate id",function(){
        cy.request({
            method:"POST", 
            failOnStatusCode: false,
            url: "https://petstore.swagger.io/v2/pet",          //auth: {username: username, password: password}
            body: {
  "id": 0,
  "category": {
    "id": 0,
    "name": "string"
  },
  "name": "Fiyona12",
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
},
        }).then((response) => {
            userId = response.body.id;
            expect(userId).to.exist;
        })
    })
     
    // GET Request
     it("TC001_Pet", function()
        {
        
        cy.request({
            method:"GET", 
            failOnStatusCode: false,
            url: this.url + "/pet/" + userId,          //auth: {username: username, password: password}
           
        }).then((response) => {
            
            // Get current date and time
            const now = new Date();
            const formattedDateTime = now.toISOString().replace(/[:.]/g, '-'); // Format date an    d time

            // Custom function to write response
            cy.writeResponse(
            "cypress/e2e/ChainingToken&ID/Response", `A_RES_petstoreChainingTC003_${formattedDateTime}.json`, response.body);
            
            // Response Assertions
            expect(response.status).to.equal(this.expectedResponse.TC002.status);   
            //expect(JSON.stringify(response.body)).to.equal(JSON.stringify(this.expectedResponse.TC002.response));
             //expect(JSON.stringify(response.body.id)).to.equal(JSON.stringify(this.expectedResponse.TC002.response.id));
            //expect(response.body).to.equal(this.expectedResponse.TC001.response);
    
        })
      
    })
})
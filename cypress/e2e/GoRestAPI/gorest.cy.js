//###   JIRA Description  =  GoRrest###
//###   Author            = Uma ###
//###   Date Modified     = Jan-2026  ###

describe("API - gorest ", function(){
        
    // Variable Declaration
    var body;
    
    
    // Pre-requisite data
    beforeEach(function(){

        // Read URL from master excel sheet
        cy.fixture("urlData/url.json").then((url) => {
            this.url = url.environment.modelGoRest.url;
        })


        // Fetching expected response data
        cy.readFile("cypress/e2e/SampleAPIFirst/Response/Res_Sample.json").then(function(expectedResponse) {
            this.expectedResponse = expectedResponse;
        })
       
    
    })

     // GET Request - Check MDL up
     it("TC001_GoRest_GET", function()
        {
        cy.request({
            method:"GET", 
            failOnStatusCode: false,
            url: this.url           //auth: {username: username, password: password}
        }).then((response) => {
            
            // Get current date and time
            const now = new Date();
            const formattedDateTime = now.toISOString().replace(/[:.]/g, '-'); // Format date and time

            // Custom function to write response
            cy.writeResponse(
            "cypress/e2e/GoRestAPI/Response", `A_RES_gorest/TC001_${formattedDateTime}.json`, response.body);
            
            // Response Assertions
            expect(response.status).to.equal(this.expectedResponse.TC001.status);   
            //expect(response.body).to.equal(this.expectedResponse.TC001.response);
    
        })
      
    })
  
      
    })



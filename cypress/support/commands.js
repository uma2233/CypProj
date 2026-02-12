// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

// Custom command to write response to JSON
Cypress.Commands.add("writeResponse", (filePath, fileName, response) => {
    const now = new Date();
    const formattedDateTime = now.toISOString().replace(/[:.]/g, '-'); // Format date and time
    let filename1= fileName.split(".");
    cy.writeFile("cypress/integration/" + filePath + "/Response/Actual_Response/" + filename1[0] + "_" + formattedDateTime + "." + filename1[1], response);
});


Cypress.Commands.add("assertJsonEqual",(actual, expected) => {
if (typeof actual === 'object' && actual !== null && typeof expected === 'object' && expected !== null) {
    for (const key in expect) {
       // expect(actual).to.contain(key)
      if (actual.hasOwnProperty(key)) {
        cy.assertJsonEqual(actual[key], expected[key]);
        }
      else{
        assert(false, key+ "  does not exist in actual response")
      }
    }
} else {
    expect(JSON.stringify(actual)).to.equal(JSON.stringify(expected));
}
 //   return data;
//})
});


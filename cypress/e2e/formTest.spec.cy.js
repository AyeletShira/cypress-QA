// formTest.js

describe('Form Tests', function () {

  beforeEach(() => {
    cy.visit('https://tools.usps.com/zip-code-lookup.htm?byaddress');
  });

  it('should submit form with valid data', function () {
    cy.get('#tCompany').clear().type('Test LTD');
    cy.get('#tAddress').clear().type('1600 Amphitheatre Pkwy');
    cy.get('#tApt').clear().type('12');
    cy.get('#tCity').clear().type('Mountain View');
    cy.get('#tState').select('CA'); // select state
    cy.get('#tZip-byaddress').clear().type('94043');
    cy.get('#zip-by-address').click(); // click the submit button

    cy.get('#submit-button').should('not.exist'); // אם כפתור ה-submit אמור להיעלם

    // Verify successful submission (example: check if a success message appears)
    cy.wait(3000); // יש לחכות בהתאם אם יש צורך לבדוק משהו לאחר ההגשה
  });

  it('should fail when address is missing', function () {
    cy.get('#tCity').clear().type('Mountain View');
    cy.get('#tState').select('CA');
    cy.get('#tZip-byaddress').clear().type('94043');
    cy.get('#zip-by-address').click();

    // check if there's a validation error or message
    cy.wait(2000);
  });


  it('should fail when city is wrong', function () {
    cy.get('#tAddress').clear().type('1600 Amphitheatre Pkwy');
    cy.get('#tCity').clear().type('Miami');
    cy.get('#tZip-byaddress').clear().type('abc');
    cy.get('#zip-by-address').click();

    // check if there's a validation error or message
    cy.wait(2000);
  });

    it('should fail when zip is invalid', function () {
    cy.get('#tAddress').clear().type('1600 Amphitheatre Pkwy');
    cy.get('#tCity').clear().type('Miami');
    cy.get('#tState').select('CA');
    cy.get('#tZip-byaddress').clear().type('abc');
    cy.get('#zip-by-address').click();

    // check if there's a validation error or message
    cy.wait(2000);
  });


});

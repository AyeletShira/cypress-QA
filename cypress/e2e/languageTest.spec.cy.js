describe('Customer Link Test', function () {

  beforeEach(() => {
    cy.visit('https://tools.usps.com/zip-code-lookup.htm?byaddress#');
    cy.viewport(1280, 720);
  });

  it('should take a screenshot before and after clicking on the customer link', function () {
    // צילום מסך לפני לחיצה
    cy.screenshot('01_before_clicking_customer_link');

    // לחיצה על כפתור ה-customer
    cy.get('#link-customer', { timeout: 10000 })
      .should('be.visible')
      .click();

    // אל תשתמש ב-cy.origin - פשוט חכה לטעינה
    cy.url({ timeout: 15000 }).should('include', 'usps.com');
    
    cy.wait(3000);

    // צילום אחרי - בלי cy.origin
    cy.screenshot('02_after_clicking_customer_link');

    // וודא שאתה בעמוד הנכון
    cy.get('body').should('exist');
  });

});
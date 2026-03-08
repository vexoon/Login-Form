/// <reference types="cypress" />

describe("Login Tests", () => {
  beforeEach(() => {
    cy.visit("http://localhost:5173/");
  });

  //for invalid scenerios

  it("should show error for invalid email", () => {
    cy.get('[data-cy="email-input"]').type("invalid-mail");
    cy.contains("Please enter a valid email address").should("be.visible");
  });
  it("should show error for invalid password", () => {
    cy.get('[data-cy="password-input"]').type("emin1234");
    cy.contains("It must contain").should("be.visible");
  });
  it("should show error for unchecked terms", () => {
    cy.get('[data-cy="terms-checkbox"]').check();
    cy.get('[data-cy="terms-checkbox"]').uncheck();
    cy.get('[data-cy="terms-checkbox"]')
      .parent()
      .should("have.class", "MuiCheckbox-colorError");
  });
  it("should show disabled button", () => {
    cy.get('[data-cy="submit-button"]').should("be.disabled");
  });

  //for valid scenerios

  it("valid email, password, check and button", () => {
    cy.get('[data-cy="email-input"]').type("test@example.com");
    cy.get('[data-cy="password-input"]').type("Sifre123!");
    cy.get('[data-cy="terms-checkbox"]').check();

    cy.get('[data-cy="submit-button"]').should("not.be.disabled").click();

    cy.contains("Uygulamaya başarıyla yönlendirildiniz.").should("be.visible");
  });
});

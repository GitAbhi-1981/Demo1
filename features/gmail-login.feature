@gmail-login
Feature: Gmail sign-in
  Scenario: Sign in with configured credentials
    Given the Gmail sign-in page is open
    When I submit the configured Gmail username
    And I submit the configured Gmail password
    Then the Gmail inbox should be open
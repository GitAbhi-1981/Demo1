Feature: Gmail homepage
  Scenario: Open Gmail
    Given the browser is on the Gmail homepage
    Then the page title should contain "Gmail"

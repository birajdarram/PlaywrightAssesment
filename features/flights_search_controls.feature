Feature: Flights search controls
  As a traveller
  I want to see the main flight search fields
  So that I can start searching for flights

  Scenario: The main search controls are visible on the flights page
    Given the user opens the flights page
    Then the departure and arrival selectors should be visible
    And the departure date field should be visible
    And the search flights button should be visible

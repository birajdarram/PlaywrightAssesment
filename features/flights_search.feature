Feature: Flights trip selection
  As a traveller
  I want to choose the trip type on the flights page
  So that I can tailor my search before I continue

  Scenario: The flights page defaults to a one-way trip
    Given the user opens the flights page
    Then the one-way trip option should be selected by default
    When the user selects the round trip option
    Then the trip type should change to round trip

Feature: Flight booking details
  As a traveller
  I want to enter passenger information on the booking page
  So that the form preserves the entered name, email, and passport number

  Scenario: Verify passenger name, email, and passport data on the booking page
    Given the user opens the flight booking page
    When the user enters passenger details
      | title | firstName | lastName | email         | phone    | nationality | passport |
      | Mr    | ram       | abc      | ram@gmail.com | 12345678 | IN          | 123456   |
    Then the booking form should retain the entered passenger details
      | title | firstName | lastName | email         | phone    | nationality | passport |
      | Mr    | ram       | abc      | ram@gmail.com | 12345678 | IN          | 123456   |

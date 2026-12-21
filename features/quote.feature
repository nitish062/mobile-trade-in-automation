Feature: Phone price quote

  Scenario Outline: Price depends on phone condition
    Given I am logged in
    When I request a quote for "<case>"
    Then the price shown is "<price>"

    Examples:
      | case           | price  |
      | good condition | ₹30000 |
      | cracked screen | ₹21000 |

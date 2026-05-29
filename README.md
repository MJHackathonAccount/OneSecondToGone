# Weekend Escape Stylist POC

A one-hour proof-of-concept for a getaway planner with:

- Preference-based recommendations
- Pre-created package cards at good prices
- History-aware ranking for returning users
- Cheapest-first fallback when no prior history exists
- Mock one-click booking actions

## Run

This is a static app.

1. Open `index.html` in a browser.
2. Change budget and preferences.
3. Toggle **User Profile** to test history behavior:
   - `Brand New Traveler` => deals sorted by lowest price
   - Returning profiles => deals sorted by prior trip tag similarity

## Notes

- All prices and package data are mocked for demo purposes.
- Booking and customization actions are simulated via modal dialogs.

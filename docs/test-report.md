# Test report

Written by Anaïs D.

## What was tested, and how

- **Task:** Book an outdoor padel court for your next game and rent two rackets. Use fictitious personal information and an email address ending in .example.
- **Who took part:** One family member who had never visited the website before.
- **Success:** The participant successfully reserves an outdoor padel court with two rackets without assistance and reaches the booking confirmation page.
- **Version of the site:** The live production website: https://one-team-one-dream-two.vercel.app/
- **Device and browser:** MacBook Air, Google Chrome in an incognito window.
- **Place:** Library.
- **Date of the test:** 23 December 2026.

## What we saw

| # | Behaviour (what you saw) | Interpretation (what you think it means) | Uncertainty (what you are not sure of) |
| --- | --- | --- | --- |
| 1 | The participant independently found Padel Court 2 and correctly identified it as an outdoor court. | The navigation and court information appear clear to a first-time visitor. | Other users may navigate differently or overlook the court type. |
| 2 | The participant selected two rackets without hesitation or asking for assistance. | The optional racket rental field appears easy to find and understand. | Other first-time visitors may interpret the rental field differently. |
| 3 | The participant successfully completed the reservation and reached the confirmation page without assistance. | The booking process appears intuitive and easy to follow. | Only one external participant was observed, so other users may experience difficulties. |

## What we changed, and the retest

- **Finding:** Findings 1, 2 and 3.
- **Fixed or not fixed:** No usability problems were observed during the first test round. No corrective changes were considered necessary based on these observations.
- **What we changed:** No code changes were made as a result of this test round.
- **Pull request:** Not applicable.

**Retest:** On 23 December 2026, a team member repeated the booking task and explored the court facilities using keyboard-only navigation and a simulated mobile viewport of 390 pixels. Both tasks were completed successfully. This was an additional verification of the existing website rather than a retest following a code change.

## The release check

- **Device and browser:** MacBook Air with Google Chrome. Mobile layout tested using Chrome DevTools at a viewport width of 390 pixels.
- **What we found with the keyboard only, and at phone width:** Both user tasks were completed successfully using only the keyboard. Navigation, court information, facilities, form fields and booking submission remained accessible. At 390 pixels, both tasks could also be completed successfully, with no horizontal scrolling, overlapping content or inaccessible form fields observed.
- **Our decision:** Release with a named follow-up: test the website on a physical smartphone with a screen reader and observe additional first-time users.

## Not tested yet

| Not tested | What could go wrong because of it |
| --- | --- |
| Screen reader accessibility | Users who rely on assistive technology may experience difficulties navigating the website or completing a reservation. |
| Booking on a physical smartphone | Touch interactions and mobile browser behaviour may differ from the simulated mobile viewport. |
| Testing with a larger group of first-time visitors | Usability problems that were not encountered by the first participant may remain undiscovered. 
|
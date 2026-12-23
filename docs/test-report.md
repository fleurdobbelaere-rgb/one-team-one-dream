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
| 4 | During additional feedback, the participant indicated that "Court available" would be clearer than "1 place left". | The original terminology does not clearly communicate that the reservation concerns an entire padel court rather than an individual player. | Other users may understand the original terminology differently. The wording did not prevent this participant from completing her reservation. |

## What we changed, and the retest

- **Finding:** Findings 1, 2 and 3.
- **Fixed or not fixed:** No corrective changes were required because the participant completed these steps successfully.
- **What we changed:** No changes were necessary for these findings.
- **Pull request:** Not applicable.

- **Finding:** Finding 4 – Court availability terminology.
- **Fixed or not fixed:** Fixed because the availability labels should clearly communicate whether an entire padel court can be reserved.
- **What we changed:** Replaced the remaining-place labels with "Court available" and replaced "Full" with "Court booked". The underlying booking logic, capacity checks and disabled state of booked time slots remain unchanged. The corresponding integration test expectations were also updated.
- **Pull request:** #16 – [Improve court availability labels based on user feedback](https://github.com/fleurdobbelaere-rgb/one-team-one-dream/pull/16).

**Retest:** On 23 December 2026, the same family member repeated the booking task after pull request #16 was merged. She reported that the new availability terminology was much clearer and successfully completed another reservation. The improvement made the availability information easier to understand without preventing the booking process from working correctly.

## The release check

- **Device and browser:** MacBook Air with Google Chrome. Mobile layout tested using Chrome DevTools at a viewport width of 390 pixels.
- **What we found with the keyboard only, and at phone width:** Before the availability label improvement, both user tasks were completed successfully using only the keyboard. Navigation, court information, facilities, form fields and booking submission remained accessible. At 390 pixels, both tasks could also be completed successfully, with no horizontal scrolling, overlapping content or inaccessible form fields observed. The updated availability labels were subsequently checked locally, and the participant successfully repeated the booking task after the improvement.
- **Our decision:** Release with a named follow-up: repeat the full keyboard-only and mobile release checks on the updated version, test the website on a physical smartphone with a screen reader and observe additional first-time users.

## Not tested yet

| Not tested | What could go wrong because of it |
| --- | --- |
| Screen reader accessibility | Users who rely on assistive technology may experience difficulties navigating the website or completing a reservation. |
| Booking on a physical smartphone | Touch interactions and mobile browser behaviour may differ from the simulated mobile viewport. |
| Testing with a larger group of first-time visitors | Usability problems that were not encountered by the first participant may remain undiscovered. |
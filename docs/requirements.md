# Requirements

Originally written by Jildert and Anaïs. Updated and tested by Anaïs for the final hand-in.

The following requirements describe the user needs, acceptance checks and results of testing the live production website.

Live website: https://one-team-one-dream-two.vercel.app/

| Id | Requirement | Serves | Check | Result |
| --- | --- | --- | --- | --- |
| R1 | A player can reserve an available court time slot using a name and email address and receives a confirmation of the saved booking. | Task 1: the player needs a confirmed reservation and the club needs to manage court availability. | On `/courts`, open a court, select an available time slot and submit fictitious details. Check the confirmation and the saved reservation in `/admin`. | passed, 30 December 2026 |
| R2 | A player cannot reserve a court time slot that is already booked. | Task 1: preventing double bookings. | Reserve an available time slot and attempt to reserve the same court and time again. Verify that the booked slot cannot be selected and that no duplicate reservation is created. | passed, 30 December 2026 |
| R3 | A player can distinguish available and booked time slots before making a reservation. | Task 1: understanding court availability. Participant feedback is documented in D6. | Open a court detail page. Available slots display "Court available" and booked slots display "Court booked". Booked slots cannot be selected. | passed, 30 December 2026 |
| R4 | A player receives a clear validation message when required booking information is missing or invalid, without losing previously entered valid information. | Task 1: preventing incomplete or invalid reservations. | Submit the booking form with an invalid email address and then with an empty name field. Check that the booking is refused, an appropriate error message appears and previously selected information is retained. | passed, 30 December 2026, for the tested invalid-email and missing-name scenarios |
| R5 | A player can see the court price before confirming a reservation. | Tasks 1 and 2: players need to understand the cost before booking. | Open Padel Court 2 and check the "At a glance" section above the booking form. The price is displayed before the reservation is submitted. | passed, 30 December 2026: EUR 24.00 per booking displayed for Padel Court 2 |
| R6 | A player can identify the price and court type of each padel court. | Task 2: comparing courts and choosing a suitable option. | Open `/courts` and review the court information. Check that prices and covered or outdoor court types are available. | passed, 30 December 2026 |
| R7 | A player can filter the court overview by available facilities and share the filtered results. | Task 2: finding a court that meets the player's preferences. | Open `/courts`, select Changing Rooms and apply the filter. Verify that matching courts appear and the URL contains `?facility=changing-rooms`. Clear the filter and check that all courts appear again. | passed, 30 December 2026 |
| R8 | A player can optionally rent up to four rackets when reserving a court. | Task 1: allowing players without equipment to make a reservation. | Select two rackets in the booking form, complete a reservation and check the confirmation and saved booking. | passed, 30 December 2026 |
| R9 | Both user tasks can be completed at a viewport width of 390 pixels without horizontal scrolling. | Mobile usability and accessibility. | Use Chrome DevTools at 390 pixels. Filter courts by facility and complete a reservation. Check that content, controls and form fields remain usable. | passed, 30 December 2026 |
| R10 | Informative images have meaningful text alternatives and form fields have associated labels. | Accessibility: helping users understand images and interact with forms. | Inspect the image alt attributes on `/courts` and the Padel Court 2 detail page. Click the booking form labels and verify that the associated fields receive focus. | passed, 30 December 2026, for the inspected images and booking form fields |
| R11 | The privacy page explains the information collected for reservations, its purpose, access, retention and relevant external services. | Privacy and transparency. | Open `/privacy` and review the information about booking data, racket rental, notes, spam prevention, cookies, OpenStreetMap and Vercel Web Analytics. | passed, 30 December 2026, for the published privacy information. Analytics operation requires separate verification in D5. |
| R12 | The website uses fictitious reservation data and reserved example email domains. | The educational project's test-data constraint. | Review the Bookings collection in `/admin`. Check names, email addresses and notes for all existing reservations. Team-created test addresses end in `.example`; automated course-check records use `example.org`. | passed, 30 December 2026: all seven existing booking records checked and team-created test data corrected |
| R13 | A player can see where the club is through a map with a marker and a written location on the contact page. | Task 1: helping players locate the club. | Open `/contact` on the live site. The map shows a marker, the place is written as text and the link below the map opens the same place. | passed, 29 December 2026 |
| R14 | Both user tasks can be completed using only a keyboard, with visible keyboard focus. | Accessibility: users who cannot use a mouse must be able to navigate and book. | Navigate the live website using Tab, Shift + Tab, Enter and the arrow keys. Filter courts and complete a reservation without using a mouse. | passed, 30 December 2026 |
| R15 | The main pages achieve a PageSpeed Insights performance score of at least 90 out of 100 on mobile and desktop. | Performance: visitors should be able to find and reserve courts without unnecessary loading delays. | Analyse the homepage, `/courts` and `/courts/padel-court-2` using Google PageSpeed Insights in both mobile and desktop modes. | passed, 30 December 2026: all six performance scores were between 99 and 100 |

## Performance test results

Google PageSpeed Insights, 30 December 2026.

| Page | Device | Performance | Accessibility | Best practices | SEO |
| --- | --- | --- | --- | --- | --- |
| Homepage | Mobile | 100 | 100 | 100 | 100 |
| Homepage | Desktop | 100 | 100 | 100 | 100 |
| Court overview | Mobile | 100 | 100 | 100 | 100 |
| Court overview | Desktop | 100 | 100 | 100 | 100 |
| Padel Court 2 | Mobile | 99 | 100 | 100 | 100 |
| Padel Court 2 | Desktop | 100 | 100 | 100 | 100 |

All six tests met the proposed performance target of at least 90 out of 100.

## Testing limitations

- Functional acceptance checks were performed on the live website using Google Chrome on a MacBook Air.
- Mobile usability was checked using a simulated viewport width of 390 pixels.
- The accessibility checks cover the inspected images, form labels, keyboard navigation and automated PageSpeed Insights results. A complete screen reader audit has not been performed.
- PageSpeed Insights results are laboratory measurements and may vary between test runs. They do not establish the performance experienced by every real visitor.
- The privacy page was updated and checked on the live website. The operation of Vercel Web Analytics must be verified separately as part of the analytics decision record.
- All reservations are educational test data. No real commercial transactions or payments are processed.
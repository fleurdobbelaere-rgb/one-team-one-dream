# Test report

Written by Anaïs D.

Team 7 – One Team One Dream

Team code: T07-ZJ29

## What was tested, and how

- **Task:** Book an outdoor padel court for your next game and rent two rackets. Use fictitious personal information and an email address ending in .example.
- **Who took part:** One family member who had never visited the website before.
- **Success:** The participant successfully reserves an outdoor padel court with two rackets without assistance and reaches the booking confirmation page.
- **Version of the site:** The live production website: https://one-team-one-dream-two.vercel.app/
- **Device and browser:** MacBook Air, Google Chrome in an incognito window.
- **Place:** Library.
- **Date of the test:** 23 December 2026.

Additional functional, accessibility, privacy, performance and analytics checks were performed by Anaïs on 30 December 2026 for the final hand-in (H3). These were internal acceptance and release checks rather than additional external participant tests.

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

The retest was documented in pull request #17.

## The release check

- **Device and browser:** MacBook Air with Google Chrome. Mobile layout tested using Chrome DevTools at a viewport width of 390 pixels.
- **Version:** Live production website.
- **Initial release check:** 23 December 2026.
- **Final release check:** 30 December 2026.
- **Tester:** Anaïs.

- **What we found with the keyboard only, and at phone width:** Both user tasks were successfully completed using only the keyboard. Navigation, facility filtering, court information, time-slot selection and booking form fields remained accessible. Keyboard focus was visible during navigation. Both user tasks could also be completed at a viewport width of 390 pixels without horizontal scrolling.

The keyboard and mobile checks were repeated on the updated production website on 30 December 2026, completing the follow-up identified during the initial release check.

### Final functional acceptance checks

| Check | Observation | Result |
| --- | --- | --- |
| Court reservation | A reservation could be completed and the booking confirmation was displayed. | Passed |
| Double-booking prevention | An already booked time slot was unavailable for selection. | Passed for the tested time slot |
| Court availability | Available and booked time slots displayed clear written status labels. | Passed |
| Invalid email address | The booking was refused, an error message appeared and the previously entered name remained filled in. | Passed |
| Missing name | The booking was refused, the message "Enter your name" appeared and the selected time slot was retained. | Passed |
| Court pricing | Padel Court 2 displayed EUR 24.00 per booking before the reservation was submitted. | Passed for the inspected court |
| Court type | Court information identified whether a court was covered or outdoors. | Passed |
| Facility filtering | Selecting Changing Rooms displayed matching courts and updated the URL to include `?facility=changing-rooms`. | Passed |
| Optional racket rental | Rackets could be requested during the reservation process. | Passed |
| Mobile usability | Both user tasks were completed at a viewport width of 390 pixels. | Passed |
| Keyboard navigation | Both user tasks could be completed without using a mouse. | Passed |
| Image alternatives | Descriptive alternative text was verified for the inspected images on the court overview and Padel Court 2. | Passed for the inspected images |
| Form labels | Clicking the booking form labels moved focus to their associated input fields. | Passed for the inspected fields |

The detailed acceptance criteria and test results are recorded in [D2 – Requirements](requirements.md).

### Privacy and test data

On 30 December 2026, the published Privacy Policy was reviewed and updated to explain the use of Vercel Web Analytics.

The updated privacy information was verified on the live website.

All seven existing booking records were inspected in the administration panel. Team-created test reservations were updated to use fictitious names and email addresses ending in `.example`.

The original automated course-check records use the reserved example.org domain.

These checks support the educational project's test-data constraint. They do not constitute a complete privacy or security audit.

### External service verification

| Integration | Verification | Result |
| --- | --- | --- |
| OpenStreetMap | Ruben tested the Contact page on a laptop and phone on 29 December 2026. The map displayed a marker and the external link opened the same location. | Passed |
| Vercel Web Analytics | Anaïs used Chrome DevTools Network on 30 December 2026. Three page-view requests were observed while navigating between the homepage, court overview and Padel Court 2. The inspected POST request returned HTTP status 200 OK. | Passed at network level |

The appearance of analytics data in the Vercel dashboard has not yet been independently verified.

Further information is available in the decision records:

- [D5 – Analytics](decisions/analytics.md)
- [D5 – Integration](decisions/integration.md)

### Performance and automated accessibility checks

Google PageSpeed Insights was used on 30 December 2026 to analyse three main pages in mobile and desktop modes.

| Page | Device | Performance | Accessibility | Best practices | SEO |
| --- | --- | --- | --- | --- | --- |
| Homepage | Mobile | 100 | 100 | 100 | 100 |
| Homepage | Desktop | 100 | 100 | 100 | 100 |
| Court overview | Mobile | 100 | 100 | 100 | 100 |
| Court overview | Desktop | 100 | 100 | 100 | 100 |
| Padel Court 2 | Mobile | 99 | 100 | 100 | 100 |
| Padel Court 2 | Desktop | 100 | 100 | 100 | 100 |

All six performance tests exceeded the proposed minimum score of 90 out of 100.

All six automated accessibility, best practices and SEO scores were 100 out of 100.

These results represent laboratory measurements and automated checks. They do not guarantee identical performance for every real visitor or establish complete WCAG compliance.

### Automated project tests

The automated project tests were executed on 23 December 2026 after the court availability improvement and repeated on 30 December 2026 at 23:52 for the final hand-in.

| Test | Result on 30 December 2026 |
| --- | --- |
| First admin | 8/8 passed |
| Migrations | 1/1 passed |
| Smoke test | 1/1 passed |
| Dynamic pages | 3/3 passed |
| Document links | 1/1 passed |
| Checks JSON | 2/2 passed |
| Line endings | 2/2 passed |
| Total test files | 7/7 passed |
| Total individual tests | 18/18 passed |

All tests executed by `npm test` passed. The total test duration was 4.31 seconds.

The documentation placeholder check and Git diff check also passed.

These results support the final release decision. The GitHub CI checks and production deployment must also be verified before the final hand-in.

### Release decision

- **Our decision:** Release with named follow-up actions.

The tested booking and informational tasks worked on the live website. The previously identified keyboard and mobile follow-up checks were completed successfully on 30 December 2026.

No blocking usability issue was identified during the final manual checks.

The booking manager must ensure that newly created time slots have a capacity of one for exclusive court reservations. On 31 December 2026, the default capacity for newly created time slots was changed from two to one in the collection configuration and database migration. Existing time slots remain unchanged and must be checked separately. Administrators must ensure that each time slot has a capacity of one for exclusive padel court reservations.

The project owner should confirm that analytics data appears in the Vercel dashboard. Further accessibility and device testing should be performed before the website is used by a real organisation.

## Not tested yet

| Not tested | What could go wrong because of it |
| --- | --- |
| Full screen reader accessibility | Users who rely on assistive technology may experience difficulties navigating the website or completing a reservation. |
| Complete booking task on a physical smartphone | Touch interactions and mobile browser behaviour may differ from the simulated mobile viewport. |
| Testing with a larger group of first-time visitors | Usability problems that were not encountered by the first participant may remain undiscovered. |
| Additional browsers and operating systems | Layout or interaction problems may occur outside the tested Chrome environment. |
| Simulated server or database failure during booking | The user may experience unclear feedback or difficulties recovering from an unsuccessful submission. |
| Simultaneous booking attempts and repeated form submissions | Concurrency or retry scenarios may expose problems not encountered during sequential manual testing. |
| Analytics dashboard reporting | Successful network requests may not necessarily result in the expected dashboard statistics. |
| External map service outage | The map may fail to load, although the written location remains available. |
| Complete privacy and security audit | Additional privacy, access-control or security issues may remain undiscovered. |
| Database backup and restore exercise | The team has not established through this test report that booking data can be successfully restored after a failure. |

These limitations should be considered when maintaining or extending the website. Further testing and maintenance responsibilities are described in [D7 – Handover](handover.md).
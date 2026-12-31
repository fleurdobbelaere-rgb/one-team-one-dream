# Hand-over

Written by Anaïs D.

Team 7 – One Team One Dream

Team code: T07-ZJ29

## Who owns what

- **Live site:** https://one-team-one-dream-two.vercel.app/
- **Repository:** https://github.com/fleurdobbelaere-rgb/one-team-one-dream
- **Admin screen:** https://one-team-one-dream-two.vercel.app/admin

| Service | What it holds | Owner (account name, not the password) |
| --- | --- | --- |
| GitHub | Source code, documentation and pull requests | Fleur – `fleurdobbelaere-rgb` |
| Vercel | Production website, deployments, analytics and environment settings | Fleur – project `one-team-one-dream` |
| Neon | Database containing courts, facilities, time slots and bookings | Fleur – database `neon-indigo-pendant` |
| Vercel Blob | Website images and uploaded media | Fleur – store `oneteamonedream-site-blob` |

Fleur is the confirmed owner of all four services and has sole access to their owner accounts. Other team members contribute through their authorised GitHub collaborator accounts and CMS access where applicable.

Passwords, API keys and database connection strings must remain in the appropriate environment settings. They must never be committed to GitHub or included in this document.

The following table describes the proposed maintenance responsibilities based on the team members' contributions and existing access rights.

| Responsibility | Owner (a role) | Who can log in | Last tested |
| --- | --- | --- | --- |
| Content | Content manager – Anaïs | Authorised editors in the Payload CMS admin panel | 31 December 2026: court associations, time slots and opening hours reviewed |
| Access | Access administrator – Fleur | Authorised administrator with permission to manage users | A complete access-management procedure has not been formally tested |
| Updates | Technical maintainers – Jonas and Jildert, supported by the other developers | Authorised GitHub collaborators | 31 December 2026: code changes, automated tests, typecheck and database migration |
| Monitoring | Website manager – Fleur | Fleur for Vercel; authorised CMS editors for booking checks | 31 December 2026: production analytics dashboard and live booking configuration checked |
| Backup and restore | Database administrator – Fleur | Fleur through the Neon owner account | A complete backup and restore exercise has not been performed |
| Ownership | Project owner – Fleur | Fleur through the four service owner accounts | Ownership confirmed on 31 December 2026; ownership transfer has not been tested |
| External integrations | Integration maintainer – Ruben | Authorised GitHub collaborators; Fleur for service-level settings | 29 December 2026: OpenStreetMap integration tested on the live website |

The individual maintenance assignments are proposed responsibilities and remain subject to team agreement. Service ownership has been confirmed.

- **Who edits which content in `/admin`:** Authorised content editors maintain court information, prices, facilities, available time slots, images and informational pages. Authorised editors can also manage fictitious test reservations.
- **How a new editor gets an account:** The access administrator creates an account through the Users collection in the admin panel and grants only the permissions required for that person's responsibilities. Access is removed when it is no longer needed.
- **What needs a developer:** Changes to booking logic, database structure, navigation, filtering functionality, website design, analytics and external integrations require a developer and a pull request.

### Ownership and continuity

Fleur is the only person with access to the owner accounts for hosting, database management and media storage. This creates a dependency on her availability.

If Fleur becomes unavailable, other team members may still contribute through their existing GitHub and CMS permissions, but they may not be able to manage production environment settings, database recovery, storage or analytics.

If the website is maintained beyond the educational project, appropriate additional administrator access or a documented ownership transfer should be arranged where supported by the service plans. Personal passwords must not be shared.

## Left out, and in which order

1. **Screen reader accessibility testing:** Users who rely on assistive technology may encounter difficulties that were not identified during keyboard-only testing.
2. **Testing on physical smartphones:** The website has been tested at a simulated mobile width of 390 pixels, but physical devices may behave differently.
3. **Database backup and restore exercise:** A complete recovery procedure has not been tested. Recovery options should be verified before the website is used for real reservations.
4. **Additional usability testing:** Testing with more first-time visitors could identify further opportunities to improve navigation and the reservation process.
5. **Automated booking confirmation emails:** Users currently receive an on-screen confirmation. Real confirmation emails are not part of the current educational booking process.
6. **Waiting list for booked courts:** Users cannot register their interest in a time slot that is already booked.

- **What does not work yet, or could break:** Available time slots may expire without being replaced. Incorrect capacity settings or court associations may affect availability. Deployments may fail, external services may become unavailable, and the database backup and restore procedure has not yet been tested. The website also depends on the availability of its service owner.
- **What to do about it:** The website manager should regularly test both user tasks on the live website. The content manager should maintain future time slots and verify their capacity, court associations and consistency with opening hours. The technical maintainers should investigate failed deployments. The database administrator should verify available backup options and perform a restore test in a separate test environment.

The website is an educational project and is not intended to process real commercial reservations.

## How you will know it works

| Measure | How and when to check | When to act |
| --- | --- | --- |
| Successful test reservations | Complete one test reservation every week using fictitious information. Verify the confirmation page and the saved record in `/admin`. | If one reservation fails, investigate the booking process immediately. |
| Available court time slots | Check the Time Slots collection in `/admin` every week. | If a court has zero future available time slots, review its availability and create appropriate new time slots. |
| Exclusive booking capacity | Check that newly created time slots have a capacity of one and are associated with an existing court. | If a time slot has an incorrect capacity or court association, investigate and correct it without disrupting existing reservations. |
| Opening hours | Compare future time slots with the published opening hours whenever new time slots are created. | If a reservation would extend beyond closing time, correct the affected time slot. |
| Failed production deployments | Monitor the Deployments section in Vercel after every merge into `main`. | If one production deployment fails, review the build log and resolve the problem before releasing further changes. |
| Analytics availability | Check the Vercel Web Analytics dashboard weekly and after changes to the analytics configuration. | If known test visits do not appear after allowing for reporting delays, check the configuration and network requests. |
| External map availability | Open the Contact page and check the map, written location and external map link after relevant changes. | If the map or link stops working, investigate the integration while retaining the written location. |

### Latest verification results

The following checks were completed during the final hand-in preparation:

| Check | Result | Date |
| --- | --- | --- |
| Automated project tests | 18 out of 18 tests passed across 7 test files | 31 December 2026 |
| TypeScript typecheck | Passed | 31 December 2026 |
| Local database migrations | All 12 migrations verified | 31 December 2026 |
| Default time-slot capacity | One, confirmed in the live administration panel | 31 December 2026 |
| Mobile usability | Both user tasks completed at a viewport width of 390 pixels | 30 December 2026 |
| Keyboard navigation | Both user tasks completed using only the keyboard | 30 December 2026 |
| PageSpeed Insights performance | Scores between 99 and 100 across six tests | 30 December 2026 |
| Automated accessibility | Scores of 100 across six PageSpeed Insights tests | 30 December 2026 |
| OpenStreetMap | Map marker and external link verified | 29 December 2026 |
| Analytics network requests | Page-view requests observed with HTTP status 200 OK | 30 December 2026 |
| Analytics dashboard | 16 visitors, 87 page views and a bounce rate of 56% over the previous seven days | 31 December 2026 |

The analytics figures demonstrate that data is collected and displayed. They do not establish the number of completed reservations or represent confirmed commercial customers.

The automated accessibility scores do not establish complete WCAG compliance.

Further testing details and limitations are documented in [D6 – Test report](test-report.md). The analytics configuration and external integration are documented in the corresponding [analytics decision record](decisions/analytics.md) and [integration decision record](decisions/integration.md).

### Maintaining court availability

The default capacity for newly created time slots was changed from two to one on 31 December 2026.

When creating a new time slot in `/admin`:

1. Select the correct padel court.
2. Enter a future date and starting time.
3. Verify that Places is set to one.
4. Check that the one-hour reservation fits within the published opening hours.
5. Save the time slot.
6. Verify that it appears on the corresponding public court page.

The default value does not prevent administrators from manually entering a higher capacity. Existing time-slot capacities must therefore be maintained separately.

Do not delete time slots with associated bookings without first reviewing the affected reservations.

### How to run, change and deploy the site safely

- On your own computer: follow [the local setup guide](guides/local-setup.md).
- Start the local development environment using `npm run dev`. The local database is separate from the production database. Use fictitious information when testing reservations.
- Run `npm test` and `npm run typecheck` before submitting code changes.
- For content model changes, coordinate with the responsible content-model team members, create the required migration and review its SQL before deployment.
- A change reaches the live site through `main`. Never use Vercel's "Promote to Production": use Redeploy, and check that the build log shows `MIGRATIONS: verified committed migrations`.

- **How a change goes live:** Create a separate branch and a pull request for each code change. Include the reason for the change, testing instructions, screenshots when the visible website changes, and an AI note. Wait for the required GitHub and Vercel checks to pass. Review the preview before merging into `main`. Verify that the production deployment is Ready and test the affected functionality on the live website.

- **How we go back:** Use Revert on the merged pull request in GitHub. This creates a new pull request that reverses the code changes. Review, test and merge it through the normal deployment process. A revert does not automatically undo database migrations or restore deleted data. Any database recovery must be handled separately by the database administrator.

### Final handover considerations

The project uses fictitious data, free service plans and no online payments. These constraints must remain in place throughout the educational project.

Before any real commercial use, the team would need to reassess privacy requirements, hosting conditions, accessibility, database recovery and account ownership arrangements.
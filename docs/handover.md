# Hand-over

Written by Anaïs D.

## Who owns what

- **Live site:** https://one-team-one-dream-two.vercel.app/
- **Repository:** https://github.com/fleurdobbelaere-rgb/one-team-one-dream
- **Admin screen:** https://one-team-one-dream-two.vercel.app/admin

| Service | What it holds | Owner (account name, not the password) |
| --- | --- | --- |
| GitHub | Source code, documentation and pull requests | fleurdobbelaere-rgb |
| Vercel | Production website, deployments and environment settings | Project owner's Vercel account; exact account name to be confirmed |
| Neon | Database containing courts, facilities, time slots and bookings | Database owner's account connected through Vercel; exact account name to be confirmed |
| Vercel Blob | Website images and uploaded media | Storage owner's account connected through Vercel; exact account name to be confirmed |

Passwords, API keys and database connection strings must remain in the appropriate environment settings. They must never be committed to GitHub or included in this document.

The following responsibilities are the proposed maintenance roles for the project. The team must confirm their assignment before the final hand-in.

| Responsibility | Owner (a role) | Who can log in | Last tested |
| --- | --- | --- | --- |
| Content | Content manager | Authorised editors in the Payload CMS admin panel | 23 December 2026: court information, facilities, images and page content updated |
| Access | Access administrator | Authorised administrator with permission to manage users | Never formally tested as a complete access-management procedure |
| Updates | Technical maintainer | Authorised GitHub collaborators | 23 December 2026: code changes tested and merged through pull requests |
| Monitoring | Website manager | Authorised Vercel users and CMS editors | 23 December 2026: deployments and live booking functionality checked |
| Backup and restore | Database administrator | Authorised Neon database owner or administrator | Never: a complete backup and restore exercise has not been performed |
| Ownership | Project owner | Owners of the GitHub, Vercel, Neon and Vercel Blob accounts | Never formally tested through an ownership transfer |

- **Who edits which content in `/admin`:** Authorised content editors maintain court information, prices, facilities, available time slots, images and informational pages. Authorised editors can also manage test reservations.
- **How a new editor gets an account:** The access administrator creates an account through the Users collection in the admin panel and grants only the permissions required for that person's responsibilities. Access is removed when it is no longer needed.
- **What needs a developer:** Changes to the booking logic, database structure, navigation, filtering functionality, website design, analytics and external integrations require a developer and a reviewed pull request.

## Left out, and in which order

1. **Screen reader accessibility testing:** Users who rely on assistive technology may encounter difficulties that were not identified during keyboard-only testing.
2. **Testing on physical smartphones:** The website has been tested at a simulated mobile width of 390 pixels, but physical devices may behave differently.
3. **Automated booking confirmation emails:** Users currently receive an on-screen confirmation. Real confirmation emails are not part of the current educational booking process.
4. **Waiting list for booked courts:** Users cannot register their interest in a time slot that is already booked.
5. **Additional usability testing:** Testing with more first-time visitors could identify further opportunities to improve navigation and the reservation process.

- **What does not work yet, or could break:** Available time slots may expire without being replaced. Deployments may fail, external services may become unavailable, and the database backup and restore procedure has not yet been tested. The website is an educational project and is not intended to process real commercial reservations.
- **What to do about it:** The website manager should regularly test both user tasks on the live website. The content manager should maintain future time slots. The technical maintainer should investigate failed deployments and the database administrator should verify the available backup options and perform a restore test in a separate test environment.

## How you will know it works

- **Successful test reservations:** Complete 1 test reservation every week on the live website using fictitious information. Check that the confirmation page appears and that the reservation is stored correctly in `/admin`. If 1 reservation fails, investigate the booking process immediately.
- **Available court time slots:** Check the Time Slots collection in `/admin` every week. If a court has 0 future available time slots, the content manager should review its availability and add appropriate new time slots.
- **Failed production deployments:** Monitor the Deployments section in Vercel after every merge into `main`. If 1 production deployment fails, the technical maintainer should review the build log and resolve the problem before releasing further changes.

How to run, change and deploy the site safely:

- On your own computer: follow `docs/guides/local-setup.md`.
- Start the local development environment using `npm run dev`. The local database is separate from the production database. Use fictitious information when testing reservations.
- Run `npm test` and `npm run typecheck` before submitting code changes.
- A change reaches the live site through `main`. Never use Vercel's "Promote to Production": use Redeploy, and check that the build log shows `MIGRATIONS: verified committed migrations`.
- **How a change goes live:** Create a separate branch and a pull request for each change. Include the reason for the change, testing instructions, screenshots when the visible website changes, and an AI note. Wait for the required GitHub and Vercel checks to pass. Review the preview before merging into `main`. Verify that the production deployment is Ready and test the affected functionality on the live website.
- **How we go back:** Use Revert on the merged pull request in GitHub. This creates a new pull request that reverses the code changes. Review, test and merge it through the normal deployment process. A revert does not automatically undo database migrations or restore deleted data. Any database recovery must be handled separately by the database administrator.
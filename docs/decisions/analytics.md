# Decision: analytics

Documented and verified by Anaïs.

Analytics configuration implemented by Fleur.

Team 7 – One Team One Dream

Team code: T07-ZJ29

## The question

- **The question:** Should our padel booking website measure how visitors use the platform, and which analytics tool should we use?
- **The need or requirement behind it:** We want to understand which pages visitors use most frequently, whether they reach the court overview and individual court pages, and which devices they use. This supports both user tasks and helps identify opportunities to improve navigation and the booking experience.

## Options considered

| Option | What it would give | What it would cost |
| --- | --- | --- |
| No analytics | No additional visitor tracking or external analytics dependency. Booking records would still provide information about completed reservations. | No financial or maintenance cost, but limited insight into website usage and navigation. |
| Vercel Web Analytics | Page views, visitor statistics, popular pages, referring websites, device types and browser information. | Free within the Hobby plan limits. Minimal configuration and maintenance because the website already runs on Vercel. |

## The decision

- **We chose:** Vercel Web Analytics.
- **What we installed, and where its settings are:** The website uses the `@vercel/analytics` package. The Analytics component is imported in `src/app/(site)/layout.tsx` and is rendered when `NEXT_PUBLIC_ANALYTICS=vercel`. The production configuration was added in pull request #23. Analytics settings and reports are managed through the Vercel project dashboard.
- **How we checked that it does what we expected:** On 30 December 2026, Anaïs opened the live production website using Google Chrome on a MacBook Air. In Chrome DevTools, the Network tab was filtered for requests named `view`. Loading the homepage generated a page-view request with HTTP status 200 OK. Navigating to the court overview and Padel Court 2 generated additional requests. Three page-view requests were observed, and the inspected request used the POST method and returned HTTP status 200 OK. This confirms successful transmission at network level. The appearance of these visits in the Vercel Analytics dashboard has not yet been independently verified.
- **Who took part in the decision:** Fleur implemented the production analytics configuration. Anaïs documented the decision, verified the network requests and updated the Privacy Policy.
On 31 December 2026, Fleur verified the Vercel Web Analytics dashboard in the production environment. The dashboard displayed 16 visitors, 87 page views and a bounce rate of 56% over the previous seven days. This confirms that analytics data is successfully collected and displayed, in addition to the previously verified HTTP 200 page-view requests.

## Why

- **Why we chose it:**
  - The website is already hosted on Vercel, so no additional analytics hosting or separate service account is required.
  - According to Vercel's pricing documentation, the Hobby plan includes 50,000 analytics events per month and a one-month reporting window. This fits the project's free-plan constraint.
  - Vercel Web Analytics provides page-level visitor statistics without using tracking cookies.
  - The starter already supports Vercel Web Analytics, reducing implementation complexity and maintenance requirements.
  - The live Network test confirmed that page-view requests are transmitted successfully when visitors navigate between pages.

- **What this evidence cannot tell us:** Page views do not establish whether visitors successfully complete a reservation or understand the website. They cannot explain why a visitor leaves a page. Booking records and usability tests are therefore still necessary. The Network test confirms successful requests but does not independently verify their appearance in the analytics dashboard.

## Consequences

- **Its cost in money and in time:** No additional financial cost is expected within the Hobby plan allowance. Configuration and maintenance require limited time. The project owner must monitor usage to avoid exceeding the free allowance.
- **Who maintains it:** The proposed responsible role is the project owner and release manager, currently Fleur. This role monitors analytics availability and usage limits.
- **What we give up:** The Hobby plan does not include custom event tracking and has a one-month reporting window. Page views alone cannot reliably measure completed reservations or booking conversion rates. Saved reservations must be counted separately through the Bookings collection in the administration panel.
- **How we could leave the tool later:** Remove or disable the `NEXT_PUBLIC_ANALYTICS` setting, redeploy the website and disable Web Analytics in the Vercel dashboard. Update the Privacy Policy accordingly. The court reservation functionality does not depend on Analytics.
- **The data it collects about our users, and whether it needs a cookie banner:** Vercel Web Analytics collects information such as visited pages, referring websites, approximate geographical location, device type and browser information for aggregated statistics. It does not use tracking cookies. A temporary visitor identifier is used instead. No additional cookie banner was introduced specifically for this analytics integration. However, the absence of tracking cookies alone does not establish that all applicable privacy and consent requirements are satisfied.

The Privacy Policy was updated on 30 December 2026 to explain the use of Vercel Web Analytics. The updated information was verified on the live website.

Booking names, email addresses and notes must not be deliberately included in analytics events or page URLs.

## Facts read on

The following official provider documentation was reviewed with AI assistance on 30 December 2026.

| Page | Its link | Read on |
| --- | --- | --- |
| Vercel Web Analytics | https://vercel.com/docs/analytics | 30 December 2026 |
| Pricing for Web Analytics | https://vercel.com/docs/analytics/limits-and-pricing | 30 December 2026 |
| Privacy and Compliance | https://vercel.com/docs/analytics/privacy-policy | 30 December 2026 |
| Getting started with Vercel Web Analytics | https://vercel.com/docs/analytics/quickstart | 30 December 2026 |

## Review when

We review this decision when the website approaches the free analytics usage limit, when Vercel changes its pricing or privacy conditions, or when the club needs more detailed information about booking conversion rates.

We also review the integration if page-view requests stop working or if analytics data does not appear in the Vercel dashboard.

Before using the website for a real commercial padel club, the hosting plan and applicable privacy requirements must be reassessed.
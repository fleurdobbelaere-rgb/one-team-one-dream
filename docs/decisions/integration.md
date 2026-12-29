# Decision: an integration

Whether the site connects to another service, and to which. Its reader comes later, with one
question: can I change this, and what happens if I do?

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

## The question

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write in one sentence what had to be decided. Add the need of your users behind it,
or the requirement it serves, and what forces a choice now.

**Example:** Do we show a map of the way to the library, and from which service? Users who reserve
a seat need to find the building (requirement R4).

</td></tr></table>

- **The question:** Which integration should we add to the site, and why?
- **The need or requirement behind it:** Players pay at the club, because the site takes no payments (see the brief, Constraints). A player who has booked a court must be able to find the club, so the Contact page has to show where it is. This is requirement R13 in docs/requirements.md.

## Options considered

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write at least two options, one row each: what the option would give, and what it
would cost. No integration at all is an option too: it is the first row here. Choose your
integration from the course's suggested list (Integration Patterns: APIs and Webhooks, Your
integration project's candidates):
- a chat window (tawk.to);
- an e-mail service for confirmations (Resend);
- a booking calendar (Cal.com);
- a newsletter sign-up;
- a map (OpenStreetMap).

None of these has been tried with this starter, so check the one you choose yourself. The brief rules
out payments, so the list has no payment provider. Add a row for each further option.

**Example:** No integration: the address as text on the "Visit us" page. It costs nothing and sends
no data to anyone, but a user must look up the way in another app.

</td></tr></table>

| Option | What it would give | What it would cost |
| --- | --- | --- |
| No integration | The place is shown as text on the Contact page. | It costs nothing and no data leaves the site, but players must look up the route themselves. |
| A map from OpenStreetMap | A map with a marker on the Contact page, so players see where the club is at a glance. | No account or key. OpenStreetMap receives each user's internet address when the map loads. |

## The decision

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write the option you chose as one sentence. Once it is installed, add what you
installed, where its settings are, and how you checked that it does what you expected: the grading
list asks for it. Until then, write "Not installed yet" on those lines. In a team, name who took part
in the decision. Working alone, delete that line.

**Example:** We chose a map from OpenStreetMap on the "Visit us" page. Its code is in the page's
file, with the library's place in it. We opened the page on the live site, on a phone and on a
laptop: the map shows the marker on the library.

</td></tr></table>

- **We chose:** A map from OpenStreetMap on the Contact page, with the place also shown as text.
- **What we installed, and where its settings are:** An OpenStreetMap embed (an iframe) and a link below it, in src/app/(site)/contact/page.tsx. The place is set in the bbox and marker numbers of the iframe src and in the link. The place as text comes from Site facts in /admin.
- **How we checked that it does what we expected:** On 29 December 2026 I opened /contact on the live site on a laptop and on a phone: the map shows a marker on the place and the link below it opens the same place on openstreetmap.org.
- **Who took part in the decision:** Ruben built it; the whole team agreed on the choice in the group chat.

## Why

<table width="100%"><tr></tr><tr><td>

**Guidance.** Give each reason with its evidence: what you checked before you decided. Then say what
that evidence cannot tell you. Two or three reasons are enough.

**Example:** The map needs no account and no key: we read OpenStreetMap's page on embedding a map.
The events coordinator told us that people phone the library to ask the way. Her answer cannot tell
us how many users would look at a map.

</td></tr></table>

- **Why we chose it:** It needs no account and no key, it is free, and it fits our constraints: free plans only and test data only. We took the embed from the Share, then HTML option on openstreetmap.org and followed the course recipe R11 (see Sources). The map shows the place at a glance, which text alone does not.
- **What this evidence cannot tell us:** We have no data on whether players use the map. The check covers only the devices and networks named above.

## Consequences

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write what you accepted with the choice, both the good and the bad. One line for each
point below is enough.

**Example:** OpenStreetMap receives each user's internet address when the map loads, and our
privacy page says so. When the service is down, the page still shows the address as text.

</td></tr></table>

- **The accounts it needs, and its cost in money and in time:** No account and no key. It costs no money and little time: one file changed and one sentence added to the privacy page.
- **Who maintains it:** The team member with the developer role (see docs/handover.md).
- **What we give up:** No route planner or directions: the map shows one marker, so players still plan their own way.
- **How we could leave the service later:** Remove the iframe and the link from src/app/(site)/contact/page.tsx and the OpenStreetMap sentence from the privacy page in /admin. Nothing else depends on it.
- **The personal data that leaves our site, and whether it needs a cookie banner:** OpenStreetMap receives each user's internet address when the map loads, and our privacy page says so. In the browser tools (Application, Cookies) we saw no cookies set by openstreetmap.org, so we decided no cookie banner is needed.
- **What happens to our site when the service is down:** The map frame stays empty, but the place is still shown as text above it on the Contact page.

## Facts read on

<table width="100%"><tr></tr><tr><td>

**Guidance.** List each provider's page you read, with its link and the date you read it. Plans and
limits change, so the date tells the next reader how old the facts are. Add a row for each page.

**Example:** OpenStreetMap's page on embedding a map, with its link, read on 20 April 2026.

</td></tr></table>

| Page | Its link | Read on |
| --- | --- | --- |
| docs/guides/recipes.md, R11 (OpenStreetMap on the contact page) | The embed is a plain iframe from openstreetmap.org with a text link below it; the place comes from Share, then HTML. | 29 December 2026 |

## Review when

<table width="100%"><tr></tr><tr><td>

**Guidance.** Name the event that should make someone look at this decision again. One line is
enough.

**Example:** We review it when the library moves, or when the map stops loading on the live site.

</td></tr></table>

When we change the place or the Contact page, or when OpenStreetMap changes how its embed works.

# Content and structure

Written by Anaïs.

Team 7 – One Team One Dream

Team code: T07-ZJ29

Our website helps recreational padel players find a suitable court and make a reservation online. The content is organised around two main user tasks: reserving a padel court and finding a suitable court based on its facilities, price and court type.

## Content inventory

| Content | User question | Source | Kept up to date by (a role) | Pages | Status |
| --- | --- | --- | --- | --- | --- |
| Court name and description | Which courts can I book? | Court records in the database | Court manager | Home, Padel courts, Court details | written |
| Court price | How much does a reservation cost? | Court records in the database | Court manager | Padel courts, Court details | written |
| Court coverage | Is the court covered or outdoors? | Court specifications | Court manager | Padel courts, Court details | written |
| Available dates and time slots | When can I play? | Time slot and booking records | Booking manager | Court details | written |
| Facilities | Which facilities are available? | Facility records in the database | Court manager | Facilities, Facility details, Court details | written |
| Facility filter | Which courts offer my preferred facilities? | Relationships between courts and facilities | Court manager | Padel courts | written |
| Racket rental | Can I rent rackets when booking? | Booking form and project requirements | Booking manager | Court details, Booking form | written |
| Booking form | How can I reserve a court? | Project requirements | Booking manager | Court details | written |
| Booking confirmation | Was my reservation successful? | Booking records in the database | Booking manager | Confirmation page | written |
| Introduction | What is One Team One Dream? | Project brief | Content editor | Home, About | written |
| Court photography | What do padel courts look like? | Illustrative photographs from Wikimedia Commons | Content editor | Home, Padel courts, Court details | written |
| Opening hours | When is the club open? | Fictional club opening hours | Content editor | Opening hours | written |
| Contact information | How can I contact the club? | Site facts and contact information | Content editor | Contact | written |
| Location and map | Where is the club located? | Fictional club location and OpenStreetMap | Content editor | Contact | written |
| Privacy information | What information is collected and why? | Booking functionality and external services | Content editor | Privacy | written |
| Photo credits | Where do the photographs come from? | Original image sources and licences | Content editor | About | written |

## Content model

The implemented content model consists of four main domain collections. The project retains the starter's technical collection slugs where appropriate while adapting their purpose and visible labels to padel court reservations.

| Collection | Its fields |
| --- | --- |
| Padel courts (`clinics`) | `name`, `slug`, `day`, `startTime`, `endTime`, `summary`, `price`, `covered`, `facilities`, `timeSlots` |
| Time slots (`timeSlots`) | `clinic`, `startsAt`, `places`, `label`, `bookings` |
| Bookings (`bookings`) | `timeSlot`, `name`, `email`, `note`, `racketRental`, `member`, `requestId` |
| Facilities (`facilities`) | `name`, `slug`, `description`, `courts` |

Supporting collections and settings include Pages, Media, Users and Site facts.

| Relation between | One-to-many or many-to-many |
| --- | --- |
| Padel courts and Time slots | One-to-many: one court can have multiple time slots, while each time slot belongs to exactly one court. |
| Time slots and Bookings | One-to-many at collection level: each booking refers to one time slot. Capacity rules prevent bookings beyond the available capacity. For exclusive padel court reservations, each time slot has a capacity of one, allowing a maximum of one booking. |
| Padel courts and Facilities | Many-to-many: one court can have multiple facilities, and one facility can be associated with multiple courts. |

- **Our many-to-many:** Padel courts and Facilities. Court detail pages display their associated facilities, and facility detail pages provide access to related courts. The relationship is stored on the courts using a relationship field with `hasMany` enabled and is read from the facilities using a join field. The same relationship supports filtering courts by facility.
- **Our drawing:** [Our content model](content-model.png)

### Implementation details

Time slot availability is calculated from booking capacity and existing reservations rather than stored as a separate boolean field.

The `startsAt` field stores the starting date and time. The database stores timestamps in UTC, while the website presents times in the Brussels time zone. The `label` field is virtual and provides a readable representation of the starting time.

The `places` field determines how many bookings are allowed for a time slot. For exclusive padel court reservations, the capacity must be set to 1.

On 31 December 2026, the technical default was changed from 2 to 1 in `src/collections/TimeSlots.ts`. A corresponding database migration, `20261230_230501`, updates the database default without changing existing time slots or deleting booking records.

The new default was verified in the live administration panel on 31 December 2026. When creating a new time slot, the Places field automatically contains the value 1.

Existing time-slot capacities must be maintained separately. Administrators can still enter a higher capacity manually, so the booking manager must ensure that exclusive court reservations always use a capacity of one.

Each time slot must be associated with an existing court. The booking manager is responsible for maintaining future time slots and ensuring that their starting times are consistent with the published opening hours. A one-hour reservation must not extend beyond the club's closing time.

The `racketRental` field stores the optional number of rackets requested, between zero and four.

The unique `requestId` field prevents repeated submissions of the same booking form from creating duplicate bookings.

The optional `member` relationship supports the starter's members' area when enabled.

Booking information is private. Access is restricted to authorised editors and, when the optional members' area is enabled, members accessing their own bookings.

The Facilities collection was implemented in pull request #9. The many-to-many relationship was implemented in pull request #10. Optional racket rental was implemented in pull request #12. Facility-based filtering was added in pull request #18.

The default court capacity was subsequently corrected in commit `b07865c` and merged into the main branch.

The content model drawing represents the four main domain collections and their relationships. Automatically generated system fields and supporting collections are omitted for readability. The change to the default capacity does not alter the fields or relationships represented in the drawing.

## Sitemap

The following sitemap describes the current website structure.

| Page | Address | Its job | Leads to |
| --- | --- | --- | --- |
| Home | `/` | Introduce the platform and encourage users to reserve a court. | Padel courts and main navigation |
| Padel courts | `/courts` | Display courts and allow filtering by facility. | Court details |
| Court details | `/courts/[slug]` | Display court information, price, facilities, time slots and the booking form. | Facility details, Booking confirmation |
| Facilities | `/facilities` | Provide an overview of available club facilities. | Facility details |
| Facility details | `/facilities/[slug]` | Explain a facility and display its associated courts. | Court details |
| Opening hours | `/opening-hours` | Inform visitors when the club is open. | Main navigation |
| About | `/about` | Explain the platform, educational purpose and photo credits. | Main navigation |
| Contact | `/contact` | Provide contact information and an OpenStreetMap map of the location. | External map link and main navigation |

The sitemap contains eight main page types. Court and facility detail pages are generated from database records.

| Page that does not count | Address |
| --- | --- |
| Booking confirmation | `/courts/[slug]/booked` |
| Privacy Policy | `/privacy` |
| Administration panel | `/admin` |
| Not-found page | An invalid website address |
| Account and login pages | `/account` and `/account/login` |

The Privacy Policy explains the collection and use of booking information, spam prevention, cookies, OpenStreetMap and Vercel Web Analytics. It also explains that the website is an educational project and that users must enter fictitious personal information.

The Opening hours page address was confirmed on 31 December 2026.

## Navigation labels

- **The words in our main menu:** Home, Padel courts, Facilities, Opening hours, About, Contact.
- **Why users will understand these words:** The navigation uses short, familiar and descriptive labels. Padel courts directly supports the booking task, while Facilities helps users discover the available amenities. Opening hours provides practical information before visiting. About explains the project, and Contact provides contact and location information.
- **Primary call to action:** "Book a court" directs visitors towards the main transactional task.
- **Footer navigation:** Provides access to supporting information, including the Privacy Policy and Opening hours, and displays the team code T07-ZJ29.

## Each user task, step by step

### Task 1: Reserve a padel court

**Type:** Transactional.

1. On the homepage, the user selects "Book a court" or "Padel courts" in the navigation menu.
2. On the Padel courts page, the user reviews the available courts and selects a suitable court.
3. On the court detail page, the user reviews the price, court type, facilities and available time slots.
4. The user selects a time slot labelled "Court available". Time slots labelled "Court booked" cannot be selected.
5. The user enters a fictitious name and an email address ending in `.example`.
6. The user optionally enters a number between zero and four rackets to rent.
7. The user optionally adds a note.
8. The user submits the booking form.
9. If required information is missing or invalid, the website displays a validation message without saving an invalid booking.
10. After a successful reservation, the confirmation page informs the user that the booking has been saved. The reservation is stored in the Bookings collection.

**Successful outcome:** The player receives confirmation of a saved reservation, and the booking manager can find the reservation in the administration panel. For a time slot with a capacity of one, the court is no longer available for another reservation.

### Task 2: Find a suitable padel court by its facilities

**
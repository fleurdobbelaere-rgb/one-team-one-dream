
# Content and structure

Written by: Anaïs

Team 7 – One Team One Dream
Team code: T07-ZJ29

Our website helps padel players find a suitable court and make a reservation online. The content is organised around two main user tasks: booking a padel court and finding a suitable court based on price and whether it is covered.

## Content inventory

| Content | User question | Source | Kept up to date by (a role) | Pages | Status |
| --- | --- | --- | --- | --- | --- |
| Court name and description | Which courts are available? | Court records in the database | Court manager | Home, Padel courts, Court details | to write |
| Court price | How much does it cost to book a court? | Pricing information provided by the court manager | Court manager | Padel courts, Court details | to write |
| Court coverage | Is the court covered or outdoors? | Court specifications | Court manager | Padel courts, Court details | to write |
| Available dates and time slots | When can I play? | Time slot records in the database | Booking manager | Court details | to write |
| Facilities | Which facilities are available at the court? | Facility information provided by the court manager | Court manager | Court details, Facility details | to write |
| Racket rental | Can I rent a racket when booking? | Rental options defined by the team | Booking manager | Court details, Booking form | to write |
| Booking form | How can I reserve a court? | Project requirements and booking form | Booking manager | Court details | to write |
| Booking confirmation | Was my reservation successful? | Booking records in the database | Booking manager | Confirmation page | to write |
| Introduction | What is One Team One Dream? | Project brief | Content editor | Home, About | written |
| Contact information | How can I contact the team? | Site facts | Content editor | Contact | written |
| Privacy information | What information is collected? | Booking form and project requirements | Content editor | Privacy | written |

## Content model

The target content model consists of four main collections. We retain the starter's technical collection slugs where appropriate and adapt their purpose to padel court reservations.

| Collection | Its fields |
| --- | --- |
| Padel courts (clinics) | Name, slug, description, price, covered or outdoor, facilities |
| Time slots (timeSlots) | Related court, date, start time, end time, availability |
| Bookings (bookings) | Name, email address, selected time slot, racket rental preference, optional note |
| Facilities (facilities) | Name, slug, description, related courts through a join field |

| Relation between | One-to-many or many-to-many |
| --- | --- |
| Padel courts and Time slots | One-to-many: one court can have multiple time slots, while each time slot belongs to one court. |
| Time slots and Bookings | One-to-many at collection level: each booking refers to one time slot. Booking rules must prevent reservations beyond the available capacity. |
| Padel courts and Facilities | Many-to-many: one court can have multiple facilities, and one facility can be associated with multiple courts. |

- **Our many-to-many:** Padel courts and Facilities. Each court detail page will display links to its facilities. Each facility detail page will display links to all courts associated with that facility. The relationship will be stored on the courts using a relationship field with hasMany enabled and read from the facilities using a join field.
- **Our drawing:** ![Our content model](content-model.png)

The Facilities collection and the many-to-many relationship are planned for Hand-in 2 and still need to be implemented.

## Sitemap

The following sitemap describes the intended website structure. The final addresses and links will be verified after implementation.

| Page | Address | Its job | Leads to |
| --- | --- | --- | --- |
| Home | / | Introduce the platform and encourage users to book a court. | Padel courts, About, Contact |
| Padel courts | /clinics | Display courts and allow users to find a suitable court based on price and coverage. | Court details |
| Court details | /clinics/<slug> | Display court information, facilities, available time slots and the booking form. | Facility details, Confirmation |
| Facility details | /facilities/<slug> | Explain a facility and show the courts associated with it. | Court details |
| About | /about | Explain the purpose of One Team One Dream. | Padel courts |
| Contact | /contact | Provide contact information for questions about the platform. | Home |

| Page that does not count | Address |
| --- | --- |
| The confirmation page | Booking confirmation address to be verified after implementation. |
| The privacy page | /privacy |
| The not-found page | An invalid address displays a not-found page. |

The court detail pages, facility detail pages and filtering functionality must be completed and verified before the final version of this document is submitted.

## Navigation labels

- **The words in our main menu:** Home, Padel courts, About, Contact.
- **Why users will understand these words:** We use short and familiar labels. Home takes users back to the starting page. Padel courts directly describes the facilities users want to find and book. About provides information about our platform, while Contact helps users find contact information. The main call-to-action, "Book a court", clearly communicates the primary task.

## Each user task, step by step

The following steps describe the intended user journeys. The exact button labels, form fields and outcomes will be verified on the live website after implementation.

**Task 1:** Book a padel court.

1. On the home page, the user selects "Book a court" or "Padel courts" in the navigation menu.
2. On the Padel courts page, the user sees the available courts and selects a suitable court.
3. On the court detail page, the user reads the court information and checks the available dates and time slots.
4. The user selects an available time slot.
5. The user enters a name and an email address in the booking form.
6. The user indicates whether racket rental is required.
7. The user submits the booking form.
8. The confirmation page informs the user that the reservation was successful. The reservation is stored in the Bookings collection.

**Task 2:** Find a suitable padel court based on price and coverage.

1. On the home page, the user selects "Padel courts" in the navigation menu.
2. On the Padel courts page, the user reviews the available courts.
3. The user selects their preferred price and coverage criteria using the available filters.
4. The court list displays the courts that match the selected criteria.
5. The user selects a suitable court to view its details.
6. The court detail page displays the price, coverage and available facilities, allowing the user to decide whether the court meets their needs.

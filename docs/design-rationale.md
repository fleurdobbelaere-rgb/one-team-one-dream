
# Design rationale

Written by: Anaïs

Team 7 – One Team One Dream
Team code: T07-ZJ29

Our website is designed to make finding and booking a padel court simple, accessible and efficient. The main design objective is to help users complete their reservation with as little effort and confusion as possible.

This document describes our current design choices and the planned improvements for Hand-in 2.

## Sketches

- **Our sketches:** ![Phone and laptop design sketches](design-sketches.png)
- **What we changed between them:** Our proposed design prioritises the booking process. The home page introduces the platform and provides a clear booking button. The court overview presents the information users need to compare courts, while the court detail page combines court information, availability and the booking form. On smaller screens, the content will be arranged vertically to make navigation and interaction easier.


## Palette and type

Our website uses a centralised colour palette defined through CSS custom properties in src/app/(site)/globals.css.

| Colour (its name and value) | What it is used for |
| --- | --- |
| Ink – #001c54 | Main text, headings, borders and primary buttons |
| Soft ink – #46597a | Secondary text and supporting information |
| Canvas – #ffffff | Main page background and text on dark buttons |
| Line – #cdd5e4 | Subtle borders and separators |
| Link and focus – #0d51d7 | Links and keyboard focus indicators |
| Blue tint – #eaf0fd | Secondary backgrounds and information notices |
| Mint – #33dfc8 | Brand accents and success indicators |
| Mint tint – #b5ebe4 | Text selection and decorative accents |
| Mint wash – #e4fbf8 | Light backgrounds and success notices |
| Purple – #705bfe | Decorative image and card accents |
| Purple tint – #ccc2ff | Secondary purple accents |
| Purple wash – #f1eeff | Light purple backgrounds |
| Coral – #ff6868 | Decorative accents and error indicators |
| Coral tint – #ffb5b5 | Secondary coral accents |
| Coral wash – #fff0f0 | Error message backgrounds |
| Yellow – #ffcf11 | Warning indicators and decorative accents |
| Yellow tint – #ffeeac | Warning labels and highlights |
| Yellow wash – #fff9df | Warning message backgrounds |

| Text colour | Background colour | Contrast ratio | Measured with |
| --- | --- | --- | --- |
| #001c54 | #ffffff | 16.23:1 | WCAG relative luminance calculation |
| #001c54 | #e4fbf8 | 15.03:1 | WCAG relative luminance calculation |
| #ffffff | #001c54 | 16.23:1 | WCAG relative luminance calculation |
| #001c54 | #fff9df | 15.35:1 | WCAG relative luminance calculation |
| #46597a | #ffffff | 7.07:1 | WCAG relative luminance calculation |
| #0d51d7 | #ffffff | 6.61:1 | WCAG relative luminance calculation |
| #001c54 | #fff0f0 | 14.66:1 | WCAG relative luminance calculation |
| #001c54 | #eaf0fd | 14.20:1 | WCAG relative luminance calculation |
| #001c54 | #ffeeac | 13.97:1 | WCAG relative luminance calculation |

All measured colour combinations exceed the WCAG AA minimum contrast ratio of 4.5:1 for normal text and 3:1 for large text.

- **Our fonts and sizes:** We use Hanken Grotesk for headings and body text, with system-ui and sans-serif as fallback fonts. Assuming a root font size of 16 px, small text is 14 px, body text is 17 px, large text is 20 px, and smaller heading sizes are 24 px and 30 px. Larger heading tokens scale responsively between 34 and 48 px, and between 42 and 72 px. Headings use a font weight of 850, while the main heading uses a weight of 900. Body text has a line height of 1.65, and reading width is limited to 68 characters.

- **Why these colours and fonts fit our users:** The combination of dark navy, light backgrounds and bright accents creates an energetic and approachable appearance suitable for a sports booking platform. Hanken Grotesk provides a modern and readable visual identity. Bold headings and prominent buttons help users identify important information and booking actions quickly. We use underlined links, visible keyboard focus indicators and written status messages so that colour is not the only way information is communicated.


## Layout at phone and laptop width

The following table describes our intended responsive layout. Both screen widths will be verified on the live website.

| Page | On a phone (390 px wide) | On a laptop (1100 px wide) |
| --- | --- | --- |
| Home | The heading, introduction, booking button and image are arranged vertically. | The text and booking button appear next to the main image. |
| Padel courts | Courts are displayed in a vertical list. Price and coverage filters remain easy to access. | Users can compare courts in a wider layout with clearly visible filtering options. |
| Court details | Court information, facilities, time slots and the booking form are arranged vertically. | Court information and booking options use the available screen width while maintaining a clear reading order. |
| Facility details | The facility description is followed by a list of associated courts. | The facility information and associated courts are presented in a wider content area. |
| About | Text is presented in a single readable column. | Text uses a comfortable reading width with additional surrounding space. |
| Contact | Contact information is presented in a simple vertical layout. | Contact information is displayed in a wider, clearly structured content area. |

## The principles we applied

| Principle | What we did | Where it shows on our site |
| --- | --- | --- |
| Visibility of system status | We display a message when courts are not yet available for booking. We plan to show availability and booking confirmation throughout the reservation process. | Home, Padel courts, Court details, Confirmation |
| Error prevention | The planned booking form will validate required information and prevent reservations for unavailable time slots. | Booking form |
| Fitts's Law | We use large and clearly visible buttons for the most important actions. | Book a court button on the home page |
| Signifiers | Buttons have a distinct appearance, and navigation links use descriptive text. | Navigation menu, booking buttons |
| Consistency | We use consistent colours, typography, navigation labels and button styles across the website. | All pages |

## Forms and feedback

**Form:** Padel court booking form, located on the court detail page.

The table describes the intended behaviour of the booking form. Each state must be verified before the final version of this document is submitted.

| State | What the user sees |
| --- | --- |
| Empty | The user selects a time slot and enters a name and email address. Racket rental and additional notes are optional. |
| Pending | The interface indicates that the reservation is being processed and discourages repeated submission. |
| Invalid | The user receives a clear error message explaining which information is missing or incorrect. |
| Full | The user is informed that the selected time slot is no longer available and is asked to select another slot. |
| Failed | The user receives an error message explaining that the reservation could not be completed and can try again. |
| Repeated | The system prevents the same request from creating an unintended duplicate reservation. |
| Saved | The user receives a confirmation indicating that the reservation has been successfully saved. |

**Form:** Court filtering form, located on the Padel courts page.

| State | What the user sees |
| --- | --- |
| Empty | All available courts are displayed before the user selects filtering criteria. |
| Pending | The court list updates according to the selected criteria. A loading indicator is shown if needed. |
| Invalid | Invalid price criteria are prevented or explained to the user. |
| Full | Not applicable because filtering does not reserve a court. If no courts match, the user sees an empty-results message. |
| Failed | If the court list cannot be loaded, the user receives an error message. |
| Repeated | Applying the same filters again does not create duplicate records or reservations. |
| Saved | Not applicable because filtering does not save a booking. The matching courts are displayed. |

## What makes it our own

- **What differs from the starter:** We changed the website name to One Team One Dream, rewrote the main page content, renamed the navigation label to Padel courts and introduced the Book a court call-to-action. We are adapting the content model and booking process to padel court reservations, including price, coverage, facilities and racket rental. We also plan to replace the original bicycle images and icon with padel-related visuals.

- **What we kept from the starter, and why it fits our users:** We kept the existing navigation structure, prominent hero section, readable typography, clear buttons and booking framework. These elements provide a familiar and accessible starting point for users who want to find and reserve a court quickly.

# Design rationale

Written by Anaïs.

Visual identity updated by Jildert.

Team 7 – One Team One Dream

Team code: T07-ZJ29

Our website is designed to make finding and booking a padel court simple, accessible and efficient. The main design objective is to help recreational padel players complete both user tasks with minimal effort and confusion.

This document describes the implemented design, its rationale and the verification performed for the final hand-in.

## Sketches

- **Our original sketches:** ![Phone and laptop design sketches](design-sketches.png)
- **What we changed between them:** Our initial sketches prioritised the booking process. The homepage introduces the platform and provides a clear booking action. The court overview allows players to compare courts and filter them by facility. The court detail page combines court information, prices, facilities, availability and the booking form.

The final implementation retains the main structure of the original sketches while introducing a distinctive sports-oriented visual identity, updated photography, facility filtering and clearer booking feedback.

On smaller screens, content is arranged vertically to maintain a logical reading order and accessible interaction.

### Responsive wireframes

![Responsive wireframes for phone and laptop](design-wireframes.png)

These AI-assisted wireframes were created retrospectively on 31 December 2026, based on screenshots of the implemented website.

They illustrate three main pages at two screen widths:

- Homepage: phone (390 px) and laptop (1100 px).
- Padel courts: phone (390 px) and laptop (1100 px).
- Court details and booking: phone (390 px) and laptop (1100 px).

The wireframes illustrate the visual hierarchy, responsive layout and main user interactions. On smaller screens, content is arranged vertically, while wider screens allow related elements to appear side by side.

The original design sketches are retained as evidence of our initial design process. The additional wireframes are simplified retrospective illustrations, not exact reproductions of every interface element.

## Palette and type

Our website uses a centralised colour palette defined through CSS custom properties in `src/app/(site)/globals.css`.

The original starter palette was adapted to create a distinctive visual identity for the fictional padel club.

| Colour (its name and value) | What it is used for |
| --- | --- |
| Ink – #0a2e2a | Main text, headings, borders and primary buttons |
| Soft ink – #4a625d | Secondary text and supporting information |
| Canvas – #fbfcf7 | Main page background and text on dark buttons |
| Line – #d5ddd2 | Subtle borders and separators |
| Link and focus – #0b5bd3 | Links and visible keyboard focus indicators |
| Blue tint – #e8f0fb | Information notices and secondary backgrounds |
| Lime (mint token) – #c8f031 | Signature brand colour, decorative offsets and success accents |
| Lime tint – #e3f7a0 | Text selection and decorative accents |
| Lime wash – #f4fcd4 | Hero backgrounds, selected time slots and success notices |
| Sky blue (purple token) – #4fb3e8 | Decorative image and card accents |
| Sky blue tint – #b9e1f6 | Secondary decorative accents |
| Sky blue wash – #e6f5fd | Light secondary backgrounds |
| Coral – #ff6868 | Decorative accents and error indicators |
| Coral tint – #ffb5b5 | Secondary coral accents |
| Coral wash – #fff0f0 | Error message backgrounds |
| Yellow – #ffcf11 | Warning indicators and decorative accents |
| Yellow tint – #ffeeac | Warning labels and highlights |
| Yellow wash – #fff9df | Warning message backgrounds |

The technical token names from the starter are retained where appropriate, even when their colour values have changed.

### Colour contrast

| Text colour | Background colour | Contrast ratio | Measured with |
| --- | --- | --- | --- |
| #0a2e2a | #fbfcf7 | 14.17:1 | WCAG relative luminance calculation |
| #0a2e2a | #f4fcd4 | 13.72:1 | WCAG relative luminance calculation |
| #fbfcf7 | #0a2e2a | 14.17:1 | WCAG relative luminance calculation |
| #4a625d | #fbfcf7 | 6.37:1 | WCAG relative luminance calculation |
| #0b5bd3 | #fbfcf7 | 5.90:1 | WCAG relative luminance calculation |

The selected text and background combinations exceed the WCAG AA minimum contrast ratio of 4.5:1 for normal text and 3:1 for large text.

Bright colours are primarily used for accents, backgrounds and visual feedback rather than running text. Important states are communicated through written labels as well as colour.

- **Our fonts and sizes:** We use Barlow Condensed for headings, loaded in font weights 700, 800 and 900, and Hanken Grotesk for body text. Both fonts are loaded through Next.js and served locally by the website, with system-ui and sans-serif as fallback fonts. Both fonts use `display: swap` to keep text readable while the fonts load. The fonts are available under the SIL Open Font Licence.

| Typography token | Size at a 16 px root font size |
| --- | --- |
| Small text | 14 px |
| Body text | 17 px |
| Large text | 20 px |
| Extra-large text | 24 px |
| 2XL | 30 px |
| 3XL | Responsive, between 34 and 48 px |
| 4XL | Responsive, between 42 and 72 px |

The CSS requests a font weight of 850 for headings and 900 for the main heading. Barlow Condensed is loaded in discrete weights, so the browser selects an available weight when an exact weight is not provided. Body text has a line height of 1.65. Reading width is limited to 68ch to maintain readability.

- **Why these colours and fonts fit our users:** The combination of dark green, lime green, sky blue and warm neutral backgrounds creates an energetic and approachable appearance suitable for a sports booking platform. Barlow Condensed provides a bold, compact and sporty visual identity, while Hanken Grotesk provides readable body text. Prominent buttons and clear headings help players identify the most important actions.

Underlined links, visible keyboard focus indicators and written status messages ensure that colour is not the only way information is communicated.

The colour palette and heading typography were updated by Jildert in pull request #24.

## Layout at phone and laptop width

The website uses responsive layouts to support both mobile and desktop users.

| Page | On a phone (390 px wide) | On a laptop (1100 px wide) |
| --- | --- | --- |
| Home | The heading, introduction, booking button and image are arranged vertically. | The text and booking button appear next to the main image. |
| Padel courts | Courts and facility filtering controls are arranged in a readable vertical layout. | Users can compare courts in a wider layout with accessible filtering options. |
| Court details | Court information, facilities, time slots and booking fields follow a vertical reading order. | Court information and the At a glance panel use the available width. Time slots can appear in multiple columns. |
| Facilities | Facility information is presented in a narrow, readable layout. | Facility information uses the available content width. |
| Facility details | The facility description is followed by its associated courts. | Facility information and related courts are presented in a wider content area. |
| Opening hours | Opening information remains readable within the narrow viewport. | Opening information uses a comfortable reading width. |
| About | Text is presented in a single readable column. | Text uses a limited reading width with surrounding space. |
| Contact | Contact information and the map follow a vertical reading order. | Contact information and the OpenStreetMap integration use the available content width. |

Both main user tasks were successfully tested on the live website at a viewport width of 390 pixels on 30 December 2026.

The website uses responsive typography, spacing and page-width tokens. Related content is grouped closely together, while larger spacing separates distinct sections.

The maximum page width is 74rem. The reading width for longer text is limited to 68ch. Responsive gutters and section spacing adapt to the available viewport width.

The visual design retains framed components with rounded corners and solid coloured offsets rather than blurred shadows.

## The principles we applied

| Principle | What we did | Where it shows on our site |
| --- | --- | --- |
| Visibility of system status | Available and booked time slots display clear written labels. Successful and unsuccessful booking attempts provide explicit feedback. | Court details, Booking form, Confirmation |
| Error prevention | Booked time slots cannot be selected. Required booking information is validated, and capacity checks prevent reservations beyond the configured capacity. | Booking form |
| Recognition rather than recall | Court prices, court types and facilities are displayed before the user reserves a court. | Padel courts, Court details |
| Fitts's Law | Prominent buttons and large interactive time-slot cards make important actions easier to select. | Homepage, Booking form |
| Signifiers | Buttons have a distinct appearance, links are underlined and navigation labels describe their destinations. | Navigation, Court details, Booking form |
| Consistency | Colours, typography, spacing, borders and interaction styles are shared through central design tokens. | All pages |
| User control | Players can change or clear the selected facility filter before choosing a court. | Padel courts |
| Accessible feedback | Error messages and booking statuses use text in addition to colour. Keyboard focus remains visible. | Booking form, Navigation |

Participant feedback resulted in a usability improvement documented in D6.

The original remaining-place terminology was replaced with "Court available" and "Court booked" in pull request #16. This better reflects the reservation of an exclusive padel court.

The participant subsequently completed another reservation successfully and indicated that the revised terminology was clearer.

The website also respects the user's reduced-motion preference through the `prefers-reduced-motion` CSS media query.

## Forms and feedback

**Form:** Padel court booking form, located on the court detail page.

| State | What the user sees |
| --- | --- |
| Empty | The user selects an available time slot and enters a name and email address. Racket rental and additional notes are optional. |
| Pending | The intended behaviour is to communicate that the booking is being processed and discourage repeated submission. This state was not separately verified during the final manual tests. |
| Invalid | A clear error summary and field-specific messages explain which information is missing or incorrect. Previously entered valid information is retained in the tested scenarios. |
| Full | Booked time slots display "Court booked" and cannot be selected. The booking capacity rules prevent additional reservations beyond the configured capacity. |
| Failed | The intended behaviour is to inform the user that the reservation could not be completed. A simulated server failure was not included in the final manual tests. |
| Repeated | A unique request identifier is used to prevent repeated submissions of the same form from creating duplicate bookings. This specific retry scenario was not separately tested manually. |
| Saved | The confirmation page informs the user that the reservation has been successfully saved. |

The booking form allows the player to request between zero and four rackets.

The invalid-email and missing-name scenarios were tested successfully on 30 December 2026. The website refused invalid submissions and displayed understandable error messages.

**Form:** Facility filtering form, located on the Padel courts page.

| State | What the user sees |
| --- | --- |
| Empty | The complete court overview is displayed before a facility is selected. |
| Pending | Applying a facility filter updates the displayed court list. A separate loading indicator was not verified. |
| Invalid | Users select from the available facility options rather than entering unrestricted filter criteria. Invalid URL parameters were not separately tested. |
| Full | Not applicable because filtering does not reserve a court.
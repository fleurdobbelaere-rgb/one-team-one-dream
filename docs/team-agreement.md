# Team agreement

## Members, roles and pairs

The team originally consisted of six members. Fien is no longer participating in the project, leaving five active team members.

The following role distribution reflects the work carried out during the project and the responsibilities for the final hand-in.

| Role | Member | Works in a pair with |
| --- | --- | --- |
| Releases and repository | Fleur | Alone |
| Content model and data | Anaïs | Jonas |
| The informational task | Jonas | Ruben |
| The transactional task | Anaïs | Jonas |
| Design and accessibility | Jildert | Anaïs |
| Research and testing | Anaïs | Jildert |

**How we share the roles:**

Our team does not follow the default role distribution for five members exactly. Responsibilities have evolved throughout the project according to individual contributions, technical requirements and the changing team composition.

### Check-in A

Fleur and Jonas were responsible for the initial technical setup and Check-in A. As the project owner, Fleur also took responsibility for repository management and resolving technical issues that required owner access.

### Initial documentation

Anaïs and Jildert worked together on the initial versions of D0 (Team agreement), D1 (Brief) and D2 (Requirements).

### Hand-in 1

Fleur, Jonas and Ruben worked together on Hand-in 1.

### Hand-in 2

Anaïs independently completed Hand-in 2, including:

- Adding price and covered court fields (R2, PR #8).
- Creating the Facilities collection and public page (R4, PR #9).
- Implementing the many-to-many relationship between courts and facilities (R6, PR #10).
- Renaming the public court routes (R5, PR #11).
- Implementing optional racket rental (R9, PR #12).
- Adapting the website content, images and branding to padel (R10, PR #13).
- Updating the administration terminology (PR #14).
- Conducting usability testing and writing the test report (D6, PR #15).
- Improving court availability terminology based on participant feedback (PR #16).
- Documenting the successful usability retest (PR #17).
- Configuring the live website content and completing the submission.

### Final hand-in (H3)

All five active team members contributed to the final stage of the project.

| Member | Contribution |
| --- | --- |
| Anaïs | Completing and updating the project documentation, including the handover note and final documentation checks. |
| Fleur | Repository and deployment management, technical troubleshooting and Vercel Analytics configuration (PR #23). |
| Jonas | Implementing the court filter based on available facilities (PR #18). |
| Ruben | Adding Opening hours to the navigation and footer (PR #19), integrating OpenStreetMap (PR #20), writing the integration decision record and updating requirement R13 (PR #21 and PR #22). |
| Jildert | Implementing the project's own colour palette and heading font (PR #24). |

## How we communicate

- **Where we talk:** One team chat for everything about the project and a call or a meeting in person when we need to decide something.
- **How quickly we answer a teammate:** Within one working day.
- **When and how long we meet:** Every Monday for 90 minutes.
- **Where we write down what we agreed:** In the team chat, in three lines after each meeting, written by a different member each week.

## How we decide

- **What a role holder decides alone:** Everything inside their role that does not change what others build. They inform the team in the chat.
- **What needs the pair:** A change to the content model or the implementation of a user task requires consultation with the relevant team members.
- **What needs the whole team:** A change to the brief, requirements or steps of a user task.
- **How we settle a disagreement, and when we write a decision record:** If we cannot agree in one meeting, the role holder decides. A decision about a tool or an integration is documented in a decision record.

## When a pull request is done

The author of a pull request merges it when all of this is true:

- The author has tested the change on its preview, including at a narrow width when something visible has changed.
- Its AI note is filled in.
- The starter's checks have finished. The author has reviewed the results and addressed failed checks where possible.
- A change to the content model includes the necessary database migration.
- Changes to the booking functionality preserve the existing capacity checks and prevent overbooking.

We ask a teammate for a review when the author is unsure about a change.

A change to the booking form is tested with a fully booked time slot before it is merged, because a fully booked court must not accept another reservation.

## The AI note

Every pull request has the section *AI note: what I asked AI, and what I checked*, under that exact heading. The note is one or two lines and has two parts: *What I asked AI* and *What I checked*. When no AI tool was used, the note says "No AI used".

- **How we check what an AI tool wrote before we use it:** We test changes on our own computers and on the preview. We document what we actually opened, tested or ran, rather than relying solely on the AI's answer. A second member reviews changes affecting the content model or booking functionality.

## When someone stops contributing

- **What counts as stopping for us:** No answer in the team chat for three working days, or a task that remains open a week after its agreed date.
- **What the pair does first:** The pair partner contacts the member directly and asks what is preventing progress.
- **What the whole team does next:** At the next team meeting, we agree on a new deadline and, if necessary, a smaller task. If the problem continues, responsibilities are redistributed.
- **How we record what happened:** We update this agreement when roles or responsibilities change.

During the project, Fien stopped participating. The remaining five members redistributed the work and continued the project.

## Agreed by

The original agreement was established on 9 December 2026. This updated version records the current team composition and actual project contributions. The updated agreement remains subject to confirmation by all five active members.

| Member | Date of original agreement |
| --- | --- |
| Anaïs | 9 December 2026 |
| Fleur | 9 December 2026 |
| Jildert | 9 December 2026 |
| Jonas | 9 December 2026 |
| Ruben | 9 December 2026 |
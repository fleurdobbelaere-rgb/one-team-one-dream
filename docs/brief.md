# Project brief
Written by Jildert,Anaïs
The short description of your site: who it is for and what it does. Its reader has never seen your
site, so write what a stranger needs to understand it. Keep the brief
to one page; the details belong in `docs/requirements.md`.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

In a team, write under the title who wrote this document, by first name or GitHub username.

## What the site is for

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write the promise the site makes as one sentence, in the form given below. The
sentence names no feature and no product. Then describe the organisation or topic the site is about.
Choose a real organisation only if it knows about the project and agrees.

**Example:** Millbrook Library's events help people in the city to reserve a seat at a free event,
so that the library knows before each event how many people are coming. Millbrook Library is a
made-up city library. It runs author talks, a reading group and story hours for children.

</td></tr></table>

- **The promise:**  [One Team One Dream's court booking] helps [recreational padel players] to [reserve a court for one hour], so that [that the club knows in advance which courts are taken].
- **Who runs it:** One Team One Dream, a made-up padel club with six courts. One club manager runs the courts and the bookings.
- **What it offers:** Six padel courts that players rent per hour. The courts differ in their facilities: some are covered. The club also lends rackets.
- **Real or made up:** Made up. The club, its courts, its prices and all bookings are test data.

## Its users

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per kind of user. Two or three kinds are enough.

A team fills in the two other tables too: two comparable sites that serve similar users, and the
questions the team cannot answer yet. Working alone, you may delete those two tables.

**Example:** A parent looks for a story hour and reserves two seats, so that the family knows it has
a place. The events coordinator opens the reservations of an event, so that she knows how many chairs
to set out. Not known yet: how many people come without a reservation. We will ask the coordinator to
count them at two events.

</td></tr></table>

| Kind of user | What they come to do | What they have when it is done |
| Recreational player | Finds a court with the facilities they want and books it for one hour | A saved booking and a confirmation with court, date and time, so that the group knows it has a court |
| Club manager | Opens the bookings of a court on a given day | An overview of which hours are taken, so that the manager knows who comes and when |


| Comparable site (its address) | Date we looked | One thing we learned from it |
|paquito padel(https://www.paquitopadel.club)| 30 November 2026 | Pictures of courts and padel players in action make visitors want to play themselves, and so to book. |
|tennisclub duinbergen(https://tennisclubduinbergen.be/terreininformatie/)|30 November 2026|The website is dull. Everything is clearly stated, but the layout is not very attractive, so we want to make ours more fun and more beautiful.|


| What we do not know yet | How and when we will find out |
| Which days are the most popular |After 2 weeks we use the data to analyse which days are the busiest|
|Whether players book last-minute or in advance| After 2 weeks we use the data to analyse how many days in advance bookings are usually made |

## The two tasks, ranked

<table width="100%"><tr></tr><tr><td>

**Guidance.** Task 1 is the primary task: the task that must work before anything else. Write each
task as an action, with its type. The four types:
- **Informational:** the user finds and understands something.
- **Transactional:** the user sends something that the site saves, such as a reservation.
- **Application:** the user does ongoing work on information that changes.
- **Platform:** users create content and interact with each other.

Your two tasks have different types, and at least one is transactional. For each task, say what users
lose when it fails. Then say in two or three sentences why task 1 must work first.

**Example:** 1. Reserve a seat at an event (transactional). Outcome: the reservation is saved for an
event that still had a seat, and the user sees an honest confirmation. When it fails, the library
does not know how many people are coming. 2. Find the events of this month that suit you
(informational). Outcome: the user knows the date, the place and the age group of each event. When it
fails, a user can still ask at the library's desk. Reserving must work first, because nothing else
tells the library how many people are coming.

</td></tr></table>

1. **Task 1 (the primary task):** Book a court for one hour
   - **Type:** Transactional
   - **Outcome:** The booking is saved for a time slot that was still free and the user sees an honest confirmation with the court, the date and the time.
   - **When it fails:** The player cannot be sure of a court and the club does not know which courts are taken, so two groups can turn up for the same court.
2. **Task 2:** Find the courts that suit you by their facilities
   - **Type:** Informational
   - **Outcome:** The user knows which courts are covered, and what each court costs per hour.
   - **When it fails:** A player must phone or visit the club to ask what the courts offer, but can still book.
     
**Why task 1 must work first:** Booking is what the club needs the site for, because nothing else tells the club which courts are taken. Without it, the site is only a brochure. Finding a court by its facilities makes booking easier, but players can still book without it.

## Constraints

<table width="100%"><tr></tr><tr><td>

**Guidance.** A constraint must hold whatever is built. The first three lines below are the
project's own limits: keep them. In the last line, add what the organisation can and cannot do, in
people, time and budget. If you have nothing to add, write "None".

**Example:** Millbrook Library has one events coordinator and no budget for paid software this year.

</td></tr></table>

- Test data only: made-up names, e-mail addresses and bookings, never real personal data.
- No payments.
- Free plans only.
- None.

## Not in this version

<table width="100%"><tr></tr><tr><td>

**Guidance.** List what you decided to leave out, so that nobody mistakes it for something
forgotten. Give each item its reason, and the condition under which you would look at it again. Two
or three rows are usual.

**Example:** No waiting list for full events: we found no need for one yet. We look at it again if
events are full more than a week before they take place.

</td></tr></table>

| Left out | Why | We look at it again when |
| Online payment | The course does not allow payments, and the club takes payment at the desk | Never in this project |
|Player accounts and memberships| Players only need to book, and we found no need for a login yet | Players ask to see or cancel their earlier bookings |
| Lessons, trainers and competitions | They are a separate service that does not serve the booking task | The club wants to offer them |

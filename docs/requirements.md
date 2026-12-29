# Requirements

What the site must do, written so that someone else can check it. Each requirement expresses a need of
your users, and has a check that passes or fails on the live site. Add a row per requirement.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

In a team, write under the title who wrote this document, by first name or GitHub username.

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per requirement. Cover both of your user tasks first, then accessibility,
privacy and speed. The five columns:
- **Id:** R1, R2 and so on. A number is never used again.
- **Requirement:** who can do what, under which condition. It names no product.
- **Serves:** the task or the need behind it, in the words of the user or the organisation, with
  the evidence it rests on, or how you will collect it.
- **Check:** the page, the action and the exact result on the live site, so that another person can
  run the check without asking you.
- **Result:** "passed" with the date you checked it on the live site, or "not yet" with what is
  missing, for example "not yet: not built".

A requirement says what the site must do. Ask of each line: can the same outcome be reached in a
different way? "A user can see which events are full" is a requirement, because a "Full" label and
"0 seats left" both reach it. "A red Full label on the button" is one way of building it.

**Example of one row:** R1. Requirement: a user can reserve one seat at an event that still has
seats, with a name and an e-mail address, and sees a confirmation that says the reservation is
saved. Serves: reserving a seat; the events coordinator needs to know before each event how many
people are coming. Check: on `/events`, open "Meet the author" and reserve a seat with made-up
details: the confirmation says the reservation is saved, and the reservation is listed in `/admin`.
Result: not yet: the reservation is listed in `/admin`, but the confirmation does not say that it
is saved.

</td></tr></table>

| Id | Requirement | Serves | Check | Result |
| --- | --- | --- | --- | --- |
| R1 | A player can book one hour on a court that is still free, with a name and an e-mail address and sees a confirmation that says the booking is saved. | Task 1, booking a court; the club needs to know in advance which courts are taken. Evidence: we ask the club manager how bookings arrive now. | On `/courts`, open a court, pick a free hour, and book with made-up details: the confirmation names the court, the date and the time and the booking is listed in `/admin`. | not yet: not built | 
| R2 | A player cannot book an hour that is already taken. | Task 1; two groups must not turn up for the same court. | Book a free hour, then try to book the same court, date and hour again: the second attempt is refused with a clear message, and `/admin` lists only one booking for that hour. | not yet: not built | 
| R3 | A player sees which hours are free and which are taken on a court, for a chosen day, before they book. | Task 1; a player wants to know if there is a court at the time the group wants to play. | On `/courts`, open a court and choose a day: free and taken hours are shown differently and a taken hour cannot be selected. | not yet: not built | 
| R4 | A player who leaves the name or the e-mail address empty, or fills in an e-mail address that is not valid, sees a message at that field, and what they already filled in stays. | Task 1; a booking without contact details is useless for the club. | In the booking form, leave the e-mail address empty and confirm: a message appears at the e-mail field, no booking is saved and the name is still filled in. | not yet: not built | 
| R5 | A player sees the price of one hour before they confirm the booking. | Task 1 and task 2; players pay at the club and want to know the price first. | Open the booking form of any court: the price per hour is shown above the confirm button. | not yet: not built | 
| R6 | A player can see for every court whether it is covered and what one hour costs. | Task 2, finding the courts that suit you. | On `/courts`, every court shows "covered" or "not covered" and its price per hour. | not yet: not built | 
| R7 | A player can show only the covered courts. | Task 2; players who do not want to play in the rain. | On `/courts`, choose "covered": only covered courts stay in the list, and the number of courts shown changes. | not yet: not built | 
| R8 | A player can add a racket rental to a booking, and the confirmation says so. | Task 1; the club lends rackets, and players who have none need to be able to ask. | In the booking form, tick racket rental and confirm: the confirmation mentions the racket, and `/admin` shows it with the booking. | not yet: not built | 
| R9 | Both tasks work at a width of 390 px, without sideways scrolling. | Accessibility and mobile use; players book on their phone. | Set the browser to 390 px wide and do both tasks from start to finish: no part of the page needs sideways scrolling. | not yet: not built | 
| R10 | Every image has a text alternative, and every form field has a visible label. | Accessibility; users of a screen reader. | On `/courts` and in the booking form, check each image for alt text and each field for a label that is connected to it (clicking the label puts the focus in the field). | not yet: not built | 
| R11 | The site stores only the name, the e-mail address, the court, the date and the hour of a booking, and a privacy page says this. | Privacy; the club only needs these details to run the day. | Open `/privacy`: it lists what is stored and why. In `/admin`, a booking holds no other personal data. | not yet: not built | 
| R12 | The site holds test data only, and e-mail addresses end in `.example`. | The project's own constraint. | Look through `/admin` and the site: no real names or e-mail addresses are present, and every e-mail address ends in `.example`. | not yet: not built | 
| R13 | A player can see where the club is: a map with a marker and the place as text on the contact page. | Task 1; players pay at the club, so a player who booked must be able to find it. | Open `/contact` on the live site: the map shows a marker, the place is also written as text, and the link below the map opens the same place. | not yet: built, still to be checked on the live site |

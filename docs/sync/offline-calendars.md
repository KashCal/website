---
sidebar_position: 7.5
title: "Offline calendars that stay on your phone"
sidebar_label: "Offline calendars"
description: Calendars that stay on your phone and never sync. Create, rename, recolor, delete, and export them in KashCal, with no account.
image: /img/social/docs/sync-offline-calendars.png
---

import Screenshot from '@site/src/components/Screenshot';

# Offline calendars

Offline calendars are KashCal's own calendars. They stay on your phone and never sync to a
server. KashCal starts with one, **Local**, and you can add more, for example one for trips
and one for a project.

In the navigation drawer and in the event form's calendar list they come last, under
**Offline**.

Other apps on your phone can't read offline calendars, even apps with calendar permission,
and they don't show in other calendar apps or their widgets. They leave the phone only in
Android's own backup and phone-to-phone transfer, when you share or export an event or a
calendar, when you move or copy an event to a calendar that syncs, or when
[automatic calendar backup](../features/backup-restore.md#automatic-calendar-backup) saves
them to a folder in a cloud storage app. Other apps that can open that folder can read
those files.

## Open the list

<Screenshot src="/img/screenshots/offline-calendars.webp" alt="The Offline calendars screen listing Gift ideas, Health, Journal, and Local with their event counts, with Local, the default, tinted" align="right" caption="Each calendar with its event count." />

Open **Settings**, then tap **Offline calendars** under **Calendars & accounts**.

The screen lists each offline calendar in alphabetical order, with its color and how many
events it holds. Your default calendar for new events has a tinted row, and TalkBack reads
"Default" for it. Above the list, a line reads "Swipe a calendar to delete it."

## Create a calendar

1. Tap **New calendar** below the list.
2. Type a name.
3. Keep the color KashCal picked, or tap the **Color:** row and pick another. A swatch, or
   **Done** after **More colors**, picks it and closes the palette.
4. Tap **Create**, or the keyboard's Done key.

Each offline calendar needs its own name. Names that differ only in case, spaces at either
end, punctuation, emoji, or a hyphen in place of a space clash, such as "Work!" and
"Work". KashCal then shows "An offline
calendar named … already exists" or "Too similar to …" under the field and keeps the sheet
open.

You can also create one while you edit an event: tap the calendar row in the event form, then
**New offline calendar** at the end of the **Offline** group. The new calendar becomes the
event's calendar.

## Rename, recolor, or export a calendar

Tap a calendar in the list. A sheet opens with its name at the top:

- **Rename**: the row turns into a name field. Tap the check mark or the keyboard's Done
  key to save, or the ✕ to keep the old name. The same name rules apply as when you create
  a calendar.
- **Color**: a palette opens below the row. Tap a color, or pick one with **More colors**
  and **Done**. The calendar takes it and the palette closes. Its events that have no color
  of their own follow it.
- **Export calendar**: opens Android's share sheet with the calendar as an `.ics` file. It's
  greyed out while the calendar has no events. See
  [Import & export](./import-export.md#export-to-ics).

The built-in **Local** calendar can't be renamed or deleted.

## Delete a calendar

1. Swipe the calendar's row left (right in a right-to-left language) to show **Delete**.
   With TalkBack, use the row's action named after the calendar, for example "Delete
   Trips".
2. Tap **Delete**. The row turns into a confirmation in place.
3. For a calendar with events, tick the box with its event count, for example "Also delete
   12 events", then tap **Delete**. **Delete** stays greyed out until the box is ticked. For
   an empty calendar, tap **Delete**.

Deleting removes the calendar and its events for good, with no undo, and cancels their
reminders. If it was your default calendar, **Local** becomes the default. Tap **Cancel** to
keep the calendar.

To keep a copy first, export the calendar. Files that automatic calendar backup saved for it
stay in the backup folder.

## What offline calendars can't do

- They can't send meeting invitations. See
  [Known limitations](../help/known-limitations.md).
- A KashCal settings backup doesn't include them. To keep a copy, turn on
  [automatic calendar backup](../features/backup-restore.md#automatic-calendar-backup). To
  move them to another phone, export each one, or copy the backup files, create the
  calendars there, and import each file into its calendar.

## Related

- [Import & export](./import-export.md): bring events in from an `.ics` file, or save a
  calendar to one
- [Event colors](../events/colors.md): give single events their own color
- [Settings](../features/settings.md): every row on the Settings screen

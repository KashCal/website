---
sidebar_position: 8
title: Import & export (.ics files)
description: KashCal reads and writes standard .ics calendar files, so you can move events in or out and keep a portable copy of a calendar.
image: /img/social/docs/sync-import-export.png
---

# Import & export

KashCal reads and writes `.ics` calendar files, so you can move events in or out or keep
a copy of a calendar.

## Import an .ics file

1. Open **Settings**. Under **Backup & restore**, tap **Import events from file**, and
   pick an `.ics` file.
2. Check the preview of the events KashCal found, with titles, dates, and locations.
3. Choose a calendar to import into. Only calendars you can write to are listed.
4. Tap **Import**. For a file with one event, the sheet is titled **Add Event** and the
   button is **Add**.

When the import finishes, a message counts what happened, for example "3 added, 1
updated", plus any events cancelled, already up to date, skipped, or failed.

Events with no reminder in the file get your default alerts. Reminders set in the file
are kept.

### Open or share a file into KashCal

Open an `.ics` file from your file manager or an email attachment and choose KashCal,
or share the file to KashCal from another app. The same import preview opens.

### Import into a device calendar

The calendar list can also show writable calendars from other apps on your phone:

- From Settings, every writable device calendar, once KashCal has calendar permission.
- From a file you open or share into KashCal, only the device calendars you turned on.
  See [Device calendars](./device-calendars.md).

A repeating event whose start the file gives in UTC keeps that UTC time, in a device
calendar as in a KashCal calendar. After a clock change, it shows an hour earlier or
later on your phone.

### When an import doesn't start

KashCal shows an error instead of the preview when the file can't be read, isn't a valid
calendar file, or has no events.

If you have no calendar you can write to, the preview shows "No writable calendars
available" and **Import** stays disabled.

## Export to .ics

To export a whole calendar:

1. Open **Settings**. Under **Backup & restore**, tap **Export calendars**.
2. A sheet lists every calendar KashCal keeps on the phone, hidden ones included: your
   iCloud and CalDAV calendars, calendar feeds, birthdays and anniversaries, and offline
   calendars. Each row shows how many events the calendar holds.
3. Tap a calendar. KashCal makes an `.ics` file and opens Android's share sheet, so you
   can save or send it.

The sheet stays open, so you can export one calendar after another. Swipe it down or
press Back to close it. A calendar with no events is greyed out. If the file can't be
made, "Couldn't create the file." shows under the row, with **Try Again**.

Device calendars aren't in the list. Export a device calendar from the app that owns it,
or export its events one at a time.

You can also export an offline calendar from its own sheet. See
[Offline calendars](./offline-calendars.md#rename-recolor-or-export-a-calendar).

To save your offline calendars on a schedule, turn on
[automatic calendar backup](../features/backup-restore.md#automatic-calendar-backup). It
writes the same file **Export calendars** makes, into a folder you choose.

To export one event, including a device calendar event, open it, tap the menu, and
choose **Export as .ics**.

### What an exported file holds

Each event goes into the file with its repeat rule, changed and deleted occurrences,
reminders, and guests. Device calendar events export without guests.

## Import vs. subscribe

Importing copies events once into a calendar you can edit. For events that keep
updating, such as holidays or sports, use a
[calendar feed subscription](./ics-subscriptions.md).

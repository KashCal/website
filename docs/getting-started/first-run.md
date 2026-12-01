---
sidebar_position: 3
title: "Getting started: your first few minutes"
sidebar_label: "Your first few minutes"
description: KashCal works the moment you open it, with no setup or sign-up. Find your way around and start with the local calendar on your device.
image: /img/social/docs/getting-started-first-run.png
---

import Screenshot from '@site/src/components/Screenshot';

# Your first few minutes

KashCal works the moment you open it. There's no setup and no sign-up.

## You start with a local calendar

KashCal comes with a calendar on your device, shown as **Local** in the navigation
drawer. Add events to it without connecting an account.

KashCal doesn't sync the local calendar anywhere, but Android backup, when it's on,
includes KashCal's data. To add more calendars like it, open
**Settings** and tap **Offline calendars**. See [Offline calendars](../sync/offline-calendars.md).

## Where are your calendars?

<Screenshot src="/img/screenshots/first-run-sheet.webp" alt="The first-run sheet: Kash above Where are your calendars?, with iCloud, CalDAV server, and On this device" align="right" caption="The first question KashCal asks." />

When nothing is set up yet, KashCal opens with a sheet that asks **Where are your
calendars?** Pick one:

- **iCloud** opens the iCloud sign-in in Settings.
- **CalDAV server** opens the CalDAV sign-in, for Nextcloud, Fastmail, Radicale, and
  other servers.
- **On this device** opens the Device calendars screen, for the Google, Outlook, and
  other calendars already on your phone. See [Device calendars](../sync/device-calendars.md).
- **Use offline calendar** closes the sheet. You start with the local calendar.

After a CalDAV sign-in, tap **Done** on the sheet that confirms it.

However you close the sheet, it doesn't come back. Add accounts later from
**Accounts & Settings**, described next.

## Add a calendar account (optional)

To bring in calendars you already have (iCloud, Nextcloud, Fastmail, and others), tap
the round avatar at the top right, then **Accounts & Settings**, or open **Settings**
from the navigation drawer. See [Sync & Accounts](../sync/index.md)
for step-by-step guides.

## Create your first event

Tap the + button in any calendar view and fill in the event form.

To type an event the way you'd say it, like *"Lunch with Sam Friday 12:30 for 1
hour"*, turn on **Smart event add** in Settings under **Event preferences**. KashCal then works out the date, time, and duration as you type.
See [Smart event add](../events/smart-event-add.md).

## Find your way around

- Switch views from the navigation drawer. Tap the menu icon or swipe in from the left
  edge.
- Jump to today with the calendar icon showing today's date, next to the menu icon.
- Search from the magnifier in the top bar, or long-press the app icon on your home
  screen and pick **Search events**.
- Show or hide calendars from the navigation drawer.

See [Navigation & shortcuts](../calendar/navigation.md) for the rest.

## Turn on reminders

On Android 13 and later, reminders need Android's notification permission. The event
form asks for it the first time you save an event with a reminder; the other places
that ask are listed in [Reminders](../events/reminders.md). Smart event add doesn't ask.
The event saves whatever you answer.

If you deny it once, KashCal explains why before asking again:

> KashCal needs notification permission to remind you about upcoming events.

Tap **Enable** to see Android's prompt again, or **Not Now** to skip it. You can change
the permission later in your phone's settings, or from **App permissions** in the
account hub. Android 12 allows notifications without asking.

If KashCal has never asked for the permission and reminders are due in the next 7 days,
for example after you sync an account, a **Reminders are off** banner shows above the
calendar. Tap **Turn on** to ask for it. See
[The "Reminders are off" banner](../events/reminders.md#the-reminders-are-off-banner).

## What's new after an update

After an update that comes with release notes, KashCal shows a sheet with a page for
each note. Swipe, or tap **Next** and **Back**, to move between pages; on the last page
**Next** becomes **Done**. A page about a feature can show **Find it in** with where to
find it. Tap **Skip**, swipe the sheet down, or tap outside it to close it early. It stays
closed until the next release with notes.

## Next steps

- [Calendar views and gestures](../calendar/views.md)
- [Connect your calendars](../sync/index.md)
- [Adjust your settings](../features/settings.md): week start, time format, event defaults
- [Browse all features](../features/index.md)

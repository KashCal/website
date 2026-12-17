---
sidebar_position: 4
title: "Known limitations: what KashCal doesn't do"
sidebar_label: "Known limitations"
description: "What KashCal for Android doesn't do: no tasks or attachments, Google and Outlook only through your phone, background sync at most every 15 minutes, and more."
image: /img/social/docs/help-known-limitations.png
---

# Known limitations

KashCal leaves some things out on purpose. Others depend on how your server works.

## Invitations depend on your calendar account

Sending and receiving meeting invitations needs a calendar account that supports
scheduling. Not every server does, and some support only part of it:

- [Offline calendars](../sync/offline-calendars.md) can't invite people. Neither can an
  account that gives KashCal no email address for you. In place of the guest list, the
  event form shows:
  > Inviting people isn't available on this account
- A calendar on your phone that no sync app manages (a local device calendar) keeps
  the guests you add but can't notify them. The event form shows:
  > This calendar can't send invitations. Guests are saved but won't be notified.

  Tap the close button on the notice to hide it.
- A few servers, SOGo and mailbox.org among them, save your guests but never send the
  invitation, and don't report it, so KashCal can't warn you. On these servers, send the
  invitation yourself. iCloud delivers invitations.
- A few servers expect the app to deliver your RSVP reply. On those, KashCal saves your
  answer, but the organizer might not get it. iCloud delivers replies for you.

## RSVP to a recurring event covers the whole series

When you answer an invitation to a repeating event, your reply applies to the whole
series, not one occurrence. KashCal shows:

> Your reply applies to the whole series.

The exception is an occurrence the organizer changed on its own: your reply to it
applies to that occurrence only.

## Account passwords don't transfer between devices

Saved passwords are encrypted with a key that stays on your phone. They aren't in
Android backups or in a KashCal settings backup. On a new
phone, sign in again. See [Privacy & Security](../privacy/overview.md).

## Background sync runs at most every 15 minutes

Android sets this limit for background work. Pull down on a calendar view to sync
right away.

## Calendar feeds are read-only

You can't edit events from an [ICS subscription](../sync/ics-subscriptions.md) in
KashCal. They belong to the source feed.

## Contact sync is two-way (beta); tasks and journals aren't synced

- Contacts (CardDAV) sync both ways, in beta: edits, deletes, and photos go between
  your iCloud or CalDAV account and your phone. Report anything that looks wrong. See
  [Contact sync](../sync/contacts.md). KashCal can also show birthdays and anniversaries
  from your phone's contacts. See [Contact birthdays](../features/birthdays.md).
- Contact sync uses the calendar account's sign-in. If your provider keeps contacts on a
  separate server KashCal can't find from that account, contacts won't sync even when
  calendars do.
- No tasks or to-dos, journals, or attachments. An attachment added in another app to an
  iCloud or CalDAV event stays on it when you edit the event in KashCal, for events up to
  about 2 MB, attachments included.

## Google and Outlook connect through your phone, not directly

Google's [CalDAV API](https://developers.google.com/workspace/calendar/caldav/v2/guide)
works only with a Google sign-in registered to a Google Cloud project, which Google can
cancel and limits with usage quotas. The Google Calendar app already syncs your calendars
to the phone, so KashCal uses that instead (see
[#437](https://github.com/KashCal/KashCal/issues/437)). Outlook and Microsoft 365 have no
CalDAV access. So both come in through **Device calendars**: if
the Google or Outlook app syncs those calendars to your phone, KashCal shows them, and
edits them when the calendar allows it. Device calendars are off until you turn them on in
Settings. See
[Device calendars](../sync/device-calendars.md) and the
[FAQ](./faq.md#does-it-work-with-google-calendar-or-outlook).

## Other services need CalDAV or an ICS link

If a service, such as a school timetable system, offers an ICS link, add it as a
[calendar feed](../sync/ics-subscriptions.md). If it has only its own app, and that
app syncs to your phone's calendar, use [Device calendars](../sync/device-calendars.md).
KashCal can't connect to a service that offers neither.

## KashCal's own calendars stay out of the phone's calendar storage

Other apps and their widgets don't see events from KashCal's own calendars: synced, feed,
birthday, and [offline calendars](../sync/offline-calendars.md). See
[Device calendars](../sync/device-calendars.md#how-this-differs-from-connecting-an-account).

## Device calendars export one event at a time

**Export calendars** in Settings lists the calendars KashCal keeps, not device calendars. To
save a device calendar to an `.ics` file, export it from the app that owns it, or export its
events one at a time with **Export as .ics**. A device event exports without its guests. See
[Export to .ics](../sync/import-export.md#export-to-ics).

## Device-calendar tags aren't all in Manage tags

**Manage tags** lists a device-calendar tag only after you add it in KashCal and save
the event. See [Tags](../events/tags.md#tags-on-device-calendar-events).

## Calendar colors are set where the calendar lives

You can't recolor an iCloud, CalDAV, or device calendar in KashCal. Change it on the
server or in the app that owns the calendar, or give events their own color. Offline
calendars, calendar feeds, and contact birthdays are recolored in KashCal. See
[Calendar colors](../events/colors.md#calendar-colors).

## One time zone per event

The event form sets one time zone for both the start and the end. For a flight across
zones, create one event per leg. See
[Creating & editing events](../events/event-form.md#what-you-can-set).

## Smart event add reads English

[Smart event add](../events/smart-event-add.md#what-you-can-type) understands English
words only. Numeric dates and times work in any language.

## Snooze is 15 minutes, and a restart clears fired reminders

KashCal's snooze length is fixed, and a reminder that has fired isn't shown again
after the phone restarts. See [Reminders](../events/reminders.md#when-a-reminder-fires).

## Views are the eight built in

KashCal has Month, Agenda, Day, 3 Days, Week, Planner, Month (Full), and Year views, plus
Insights. There's no multi-month grid (like a 3- or 6-month view). KashCal uses the
Gregorian calendar only, with no other calendar systems (such as Hijri or lunar).

## The date icon is a different icon each day

With the **Today's date** icon, your launcher sees a new app entry each day, so:

- On some launchers, such as Pear Launcher, the KashCal shortcut drops off the home screen
  when the day changes. Add it
  again from the app drawer, or keep the **Default** icon.
- A name you give the icon in your launcher resets when the day changes.

The other icons don't have these problems. See
[App Icon](../calendar/navigation.md).

## Updates can't cross install sources

Google Play and F-Droid sign KashCal with their own keys. The GitHub Releases,
IzzyOnDroid, and Obtainium APKs share KashCal's own key. Android won't install an
update signed with a different key, so to switch sources, say from F-Droid to the GitHub
APK, you uninstall first, which deletes the app's data on your phone.

Before you switch:

1. [Back up your settings](../features/backup-restore.md).
2. Events in offline calendars aren't on a server or in a settings backup.
   [Export each calendar to .ics](../sync/import-export.md#export-to-ics).

After you install from the other source, restore the backup, create your offline
calendars again, import each .ics file into its calendar, and add your accounts again.
If you use device calendars, pick them again.

---

If something you expected to work isn't listed here or in
[Troubleshooting](./troubleshooting.md), it may be a bug. See
[Before you file a bug](./report-a-bug.md).

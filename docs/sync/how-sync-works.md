---
sidebar_position: 2
title: "How calendar sync works"
sidebar_label: "How sync works"
description: "KashCal is offline-first: your changes save on the phone at once and sync with your CalDAV servers in the background. Here's when and how."
image: /img/social/docs/sync-how-sync-works.png
---

# How sync works

KashCal is offline-first. Every change saves on your phone at once, and KashCal
sends it to your server in the background.

## What works offline

With no connection, you can:

- View your events, as of the last sync
- Create, edit, and delete events
- Change settings

When you're back online, KashCal sends your changes to the server. If you pull down to
refresh while offline, it shows:

> You're offline. Changes will sync when you're back online.

## When sync happens

- When you open KashCal, and each time you come back to it from another app.
- After every change to an event in an iCloud or CalDAV calendar. Offline, the change
  goes as soon as you're back online.
- When you pull down on any calendar view. This also refreshes your
  [calendar feeds](./ics-subscriptions.md#how-often-feeds-refresh).
- From a widget: tap the refresh button on the Today's Agenda, Week View, or
  Upcoming widget.
- In the background, on the **Sync frequency** schedule in
  [Settings](../features/settings.md#sync). With **Manual only**, background sync
  stops.

A change made elsewhere shows up at the next of these syncs.

Pull to refresh shows a spinner. The status strip at the top of the calendar ("Syncing
calendars…") shows for the first sync of a new account and for Force full sync, and ends
with "Sync complete" or "Sync failed" and the reason. If any calendar fails in a sync
while KashCal is open, the strip shows "Sync complete with errors".

## What changed

When a sync adds rows to [Recent changes](#recent-changes), a message at the bottom of
the screen sums them up, for example "New event: Team lunch", "3 events updated", "1
occurrence cancelled", or "5 calendar updates". Tap **View** to open **Recent changes**.
A background sync that posts a [change notification](#change-notifications) shows no
message.

### Recent changes

**Recent changes** lists the last 7 days of changes to your iCloud and CalDAV calendars
made outside KashCal on this phone, for example on another device, by someone you share a
calendar with, or in an invitation an organizer sends or updates. Open it from the
[account hub](../calendar/navigation.md#the-account-hub), or tap **View** on the sync
message.

- Rows are grouped by the day the change arrived: **Today**, **Yesterday**, then the
  date, newest first.
- Each row shows the event's title, when it takes place, a dot in its calendar's color,
  and what changed: "Moved from" and the old time, **Time changed**,
  **Location changed**, **Title changed**, or **Repeat changed**. A change to anything
  else, such as the notes, shows the row with no detail. One date of a repeating event
  that was deleted shows as **Cancelled**.
- Tap a row to open the event. Rows for removed or deleted events and cancelled dates
  don't open.
- Swipe a row to the left to dismiss it (to the right in right-to-left languages). A
  single row has no undo.
- **Clear all** hides every row. To bring them back, tap **Undo** under the title within
  4 seconds (longer if you've asked Android for more time to take action), before you
  close the sheet.

### Change notifications

Turn on **Change notifications** in Settings, under **Sync**, to get a notification when
a background sync (the periodic one, or one a widget starts) finds changes. It's off by
default. Turning it on asks for notification permission if needed, and opens Android's
settings if KashCal's notifications or its **Calendar updates** channel are off.

The notification uses the wording of the Recent changes rows:

- One change names the event and what changed. Tap it to open the event.
- Two or three changes get one line each. Tap to open **Recent changes**.
- More changes give the count and the calendars involved. Tap to open **Recent changes**.

Other syncs, such as pull to refresh or the sync when you open KashCal, show the message at the bottom of the
screen instead.

## Force a full sync

If a calendar seems out of date, open Settings and tap
**Force full sync** under **Troubleshooting** (see [Troubleshooting tools](../help/advanced-options.md#force-full-sync)).
A line with a checkbox replaces the row, for example "Re-download 6 calendars from 2
accounts. Changes not yet synced are kept." Tick the box, then tap **Start**. A
notification reports the result.

**Sync history**, in the same section, lists the syncs of the last 48 hours.

## How far KashCal syncs

KashCal downloads all future events, up to the year 2100, and one year of past events by
default. Set the past with **Sync lookback** in [Settings](../features/settings.md#sync).
Widening it starts a full sync to fetch older events. Narrowing it removes one-time
events from your accounts and calendar feeds that ended before the new lookback; the
server keeps its copies.

## When your change and the server's copy differ

If the event changed on the server since your last sync, KashCal keeps the details you
changed and the server's version of the rest. If that fails, the server's version wins.
If the event was deleted on the server, it's
deleted on your phone too. If KashCal can't get the server's version for three syncs, it
drops your change and notifies you. For one event, the notification names it:

> Local changes to "Team lunch" were lost due to sync conflict. Server version will be
> used.

A change that can't reach the server for 30 days is dropped the same way, and a
notification tells you.

## If something goes wrong

If some events can't be read from the server, a notification says "Some events couldn't be
synced" and names the calendar. For a connection that won't sync, see
[Sync troubleshooting](../help/troubleshooting.md).

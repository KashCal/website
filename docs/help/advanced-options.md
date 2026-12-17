---
sidebar_position: 5
title: "Troubleshooting tools and debug reports"
sidebar_label: "Troubleshooting tools"
description: Use the Troubleshooting section in Settings to view sync history, force a full sync, or export a debug report for a bug report.
keywords: [troubleshooting, debug report, sync history, force full sync, sync logs, bug report]
image: /img/social/docs/help-advanced-options.png
---

# Troubleshooting tools

The **Troubleshooting** section of Settings has three tools for when sync fails or
KashCal closes on its own. Tap the avatar in the top-right corner, tap
**Accounts & Settings**, then scroll to **Troubleshooting**.

## Sync history

**Sync history** lists the sync sessions of the last 48 hours. Each session shows its
calendar, how many events were pushed and pulled, and any failures. Tap a session for
details such as its duration, skipped events, and warnings. Only iCloud and CalDAV
accounts are listed.

## Copying or clearing the history

The **Sync History** sheet has two icon buttons at the top:

- The copy button (two overlapping pages) copies the history as text. The text includes
  your calendar names, so check it before you share it.
- The trash can button clears all sessions right away, with no confirmation.

## Force full sync

**Force full sync** downloads all calendar data from your iCloud and CalDAV accounts
again. Changes not yet synced are kept. Tap it, tick the box on the line that opens,
then tap **Start**, or tap **Cancel**.

Offline calendars, device calendars, calendar feeds, and accounts whose **Calendar**
switch is off are left out. With no iCloud or CalDAV account to sync, the row is greyed
out and reads **No sync account set up**.

## Debug report

**Export debug report** makes a text file to send with a
[bug report](./report-a-bug.md). Send it soon after the problem: the app log keeps only
recent activity.

1. Tap **Export debug report**. A sheet titled **Debug report** lists what the file
   holds.
2. Tap **Share report**, then pick where to send it in Android's share menu, such as
   your email app.

The file holds:

- **Why the app closed recently:** each time Android recorded KashCal closing, and
  why, such as a crash, a freeze, or low memory.
- **App log:** KashCal's own messages, including crash details.
- **Sync history:** the sessions in **Sync history**, up to 48 hours back.
- **Waiting changes:** how many edits aren't sent to your server yet. For each one that
  failed or that KashCal gave up on, the event's title, its calendar, and the error.
- **Setup:** the app and Android version, phone model, language, permissions, battery
  settings, account types, last sync times, and counts of calendars, feeds, and events.

KashCal makes the file when you tap **Share report** and sends it only where you send it.
Each report stays in KashCal's cache on the phone until the next one replaces it.
Email addresses, web addresses, IP addresses, and tokens in the file are masked. Event
titles, calendar names, and contact names aren't, so send it by email, not in a public
post. If the file can't be made, KashCal says "Couldn't create the debug report".

## When you'd use them

- A change isn't showing up or a calendar is stuck: **Force full sync**.
- You want to see what a sync did: **Sync history**.
- KashCal crashed or a sync keeps failing, and you're filing a bug: **Export debug
  report**.

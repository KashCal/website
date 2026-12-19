---
sidebar_position: 1
title: "Privacy and security: no account, no tracking"
sidebar_label: "Privacy & Security"
slug: /privacy/overview
description: "How KashCal protects your calendar: no KashCal account, no tracking, no KashCal servers, and passwords encrypted on your device."
image: /img/social/docs/privacy-overview.png
---

# Privacy & Security

Your calendar shows where you go, who you meet, and what's coming up. KashCal keeps it yours.

:::tip[The short version]
- No KashCal account and no KashCal servers. We have nowhere to put your data and no way
  to reach it.
- No tracking, ads, or analytics in the app.
- Your data lives on your device. KashCal syncs it only with the servers and feeds you
  connect.
- Your passwords are encrypted on your phone with a key held in the Android Keystore.
- You can check all of this: the code is open source, and F-Droid builds the app from it.
:::

## Data safety at a glance

KashCal's answers to the questions on app-store "data safety" labels:

| Question | KashCal's answer |
|----------|------------------|
| Data collected | None. KashCal collects no personal data. |
| Data shared with third parties | None. |
| Data sent to KashCal | None. There are no KashCal servers. |
| Where your data is stored | On your device, on the calendar and contact servers you connect, and in files you export or back up to a folder you choose. |
| Is data encrypted in transit? | Yes, over HTTPS, unless you type an `http://` address yourself (see [below](#everything-travels-encrypted)). |
| Can you delete your data? | Yes. Remove an account to delete its data from your phone, or uninstall KashCal to delete all of it. Files you exported or backed up stay where you saved them. Data on your own servers stays under your control there. |

## No accounts, no tracking, no KashCal servers

- There is no KashCal account to create. You connect your own calendar servers.
- No analytics, telemetry, or advertising. KashCal contains no tracking SDKs, collects no
  usage data, and sends no crash reports.
- There are no KashCal servers, so your data never reaches us. We have nothing to collect,
  lose, or sell.

## What leaves your phone (and what doesn't)

Your calendars and events are stored in KashCal's private app storage, which other apps
can't read. That includes your [offline calendars](../sync/offline-calendars.md): they
aren't in Android's shared calendar storage, where any app with calendar permission could
read them. KashCal connects only to these places:

- Your calendar server (iCloud, Nextcloud, Fastmail, and so on). It gets your events
  (titles, times, locations, notes, and guests) and your RSVP answers. When you open
  **Add from account** in Calendar Feeds, KashCal asks the server for the feeds saved on
  your account.
- Your contact server, if you turn on [contact sync](../sync/contacts.md). KashCal
  downloads the account's contacts and sends back the changes you make to them on
  your phone. It fetches contact photos only from the same domain as that server.
- The feeds you subscribe to, each fetched from its own URL: one you gave, or one your
  calendar server listed when you used **Add from account**. A holiday calendar you add
  from the built-in list is fetched from thunderbird.net, which hosts those feeds.
- A certificate authority's server, when your server's HTTPS certificate is missing an
  intermediate certificate. KashCal downloads it from the address named in the server's
  certificate.

Other paths are Android's, not KashCal's own connections:

- When you type a location of 5 or more characters, including a letter, in the event
  form, KashCal asks Android's geocoding service for address suggestions. Your phone's
  system provider answers.
- If you turn on [device calendars](../sync/device-calendars.md), events you save to
  a Google, Outlook, or work calendar are synced by the app that owns that calendar.
- Contacts you sync go into your phone's address book, where other apps with
  Contacts permission can read them.
- Android's backup and phone-to-phone transfer include KashCal's events and settings,
  but not your passwords or your automatic calendar backup settings.
- When you share or export an event or a calendar, or share your year recap card, Android
  hands the file to the app you pick.
- If you turn on [automatic calendar backup](../features/backup-restore.md#automatic-calendar-backup),
  KashCal writes your offline calendars as `.ics` files into the folder you pick. Other
  apps that can open that folder can read the files, and a cloud storage app uploads them
  if the folder is its own.
- Print your week hands the printout to Android's print system and the printer or service
  you pick. The printout has event titles, times, locations, and calendar names, not notes, and
  loads nothing from the network.
- Tapping a link opens your browser. **Join** on a meeting hands its link to Android,
  which opens it in the meeting service's app or your browser. KashCal's help, privacy,
  and donate links go to kashcal.onekash.org, the license link under the holiday list goes to
  creativecommons.org, and the **Source code** row (account hub, then **About**) and the
  report button on a database error go to GitHub.
  Tapping an address with no maps app installed opens openstreetmap.org.

Contact birthdays, search, Insights, the year recap, and reminders are computed on your device.

## Everything travels encrypted

KashCal talks to your servers over HTTPS. A server address you enter without `http://`
or `https://` becomes `https://`, and `webcal://` feed links open over HTTPS. Plain
`http://` works only if you type it yourself, for example for a server on your own
network.

For a server with a self-signed certificate, turn on **Trust insecure connection** when
you add a CalDAV account. KashCal then accepts any certificate and hostname from that
server without checking them, so use it only for a server you control.

## How your passwords are protected

Account passwords are encrypted on your device with AES-256-GCM. The key is held in the
Android Keystore, which is hardware-backed on devices that support it. Passwords are
never stored in readable form and are left out of Android backups.

The key belongs to your device, so your saved passwords can't be taken from a backup and
used on another phone. When you move to a new phone, you enter your passwords again.

If the key in the Android Keystore is lost or replaced, KashCal can't read the saved
passwords. It deletes the passwords of every account, and you sign in to each account
again. Your calendars and events stay on the phone, and signing in reconnects the same
account. See [signing in again to CalDAV](../sync/providers/caldav.md#signing-in-again)
and [to iCloud](../sync/providers/icloud.md#signing-in-again).

## Permissions, and why each is needed

What each permission is for:

| Permission | Why |
|------------|-----|
| Internet & network state | Sync your events with your calendar servers, and handle going offline and online |
| Local network access | Reach self-hosted CalDAV servers on your home or office network (Android 17 and newer) |
| Notifications | Show event reminders, invitations, change notifications, and sync status |
| Exact alarms | Deliver reminders at the right minute |
| Run after restart | Reschedule your reminders after a reboot |
| Foreground service and wake lock | Let a sync finish in the background, with a progress notification while it runs |
| Vibrate | Buzz on reminder notifications |
| Read contacts | Suggest people when you add guests, show contact birthdays, and read contacts for contact sync |
| Write contacts | Save your account's contacts to your phone's address book, for contact sync |
| Read calendar | Show calendars from other apps on your phone |
| Write calendar | Create, edit, and delete events in those device calendars |
| Read and write sync settings | Register KashCal's accounts with Android's sync system, and ask a device calendar's own app to sync |
| Biometric | The optional [App lock](../features/app-lock.md) |

KashCal asks for Notifications, Contacts, Calendars, and Local network when you use a
feature that needs them. If you decline, the rest of the app still works.

To review these four, open **App permissions** from the
[account hub](../calendar/navigation.md#the-account-hub). Notifications shows from
Android 13, and Local network from Android 17. The info button on each row explains why
KashCal asks. A granted permission shows **Allowed**; tap its row to open its system
setting. Otherwise, tap **Allow** to grant it.

## Don't take our word for it

You can check these claims yourself:

- Read the code. KashCal is free and open source under the Apache-2.0 license, on
  [GitHub](https://github.com/KashCal/KashCal).
- Check the build. F-Droid compiles its releases from that public source, so the app
  on your phone matches the code you can read.
- Watch the network. A network monitor shows KashCal's traffic going only to the places
  listed [above](#what-leaves-your-phone-and-what-doesnt).

:::note[Want the details?]
For the formal version, read the [Privacy Policy](./privacy-policy.md).
:::

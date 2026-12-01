---
sidebar_position: 1
title: "Sync and calendar accounts"
sidebar_label: "Sync & accounts"
slug: /sync
description: Connect KashCal to the calendar servers you already use. It speaks CalDAV, the open standard behind iCloud, Nextcloud, Fastmail, and most services.
image: /img/social/docs/sync-index.png
---

import Screenshot from '@site/src/components/Screenshot';

# Sync & Accounts

KashCal shows the calendars from the servers you already use on one screen. It connects to
CalDAV, the open standard behind iCloud, Nextcloud, Fastmail, and other calendar services.

## Ways to bring in calendars

- iCloud: connect your Apple calendars. See [iCloud setup](./providers/icloud.md).
- Any CalDAV server: Nextcloud, Fastmail, Radicale, Baikal, Zoho, mailbox.org, Stalwart, SOGo, Infomaniak, Davis, Purelymail, and others. See [CalDAV setup](./providers/caldav.md).
- Contacts (CardDAV, beta): sync the contacts on your iCloud or CalDAV account with your phone, both ways. See [Contact sync](./contacts.md).
- Calendar feeds (ICS): subscribe to holiday, sports, or school calendars. See [Calendar feeds](./ics-subscriptions.md).
- Device calendars: show calendars from other apps on your phone. See [Device calendars](./device-calendars.md).
- Import/export files: bring in or save out `.ics` files. See [Import & export](./import-export.md).

## Before you start

- You can use KashCal without connecting an account.
- Your password is encrypted on your phone and never sent to KashCal. There are no KashCal servers. See [Privacy & Security](../privacy/overview.md).
- For a CalDAV account you enter a server address, username, and password. See [CalDAV setup](./providers/caldav.md).

## Managing your accounts

<Screenshot src="/img/screenshots/accounts.webp" alt="The Accounts screen with an iCloud, a Nextcloud, and a Fastmail account" align="right" caption="Each account with its calendar count." />

Tap the avatar in the top-right corner, then **Accounts & Settings**, then
**Calendar accounts**. The navigation drawer has a **Settings** entry too. Each account
row shows how many calendars it syncs and flags sync trouble with **Sync issue**. An account
whose **Calendar** switch is off shows a **Sync off** badge after its name. An iCloud account
whose saved password KashCal can no longer read isn't listed; see
[iCloud setup](./providers/icloud.md#signing-in-again). Tap an account to open its
sheet:

- To rename the account, tap its name at the top of the sheet. The **Rename Account** sheet opens.
- To turn calendar sync off or on, use the **Calendar** switch ("Sync this account's calendars").
- To sync contacts, use the **Contacts** switch. See [Contact sync](./contacts.md).
- To sync right away, tap **Sync Now**. While a sync runs, the sheet shows **Syncing…**.
- To pick up calendars you added on the server, tap **Discover New Calendars**. If it
  finds any, the calendar count shows how many are new.
- To update your password, tap **Change Password**. If KashCal can no longer read a CalDAV
  account's saved password, the sheet shows **Sign In Again** in its place. See
  [CalDAV setup](./providers/caldav.md#signing-in-again).
- To remove the account, tap **Sign Out** and confirm. This removes the account's synced calendars from this device. Your events stay on the server, and your offline calendars stay on the device.

After a failed sync, the sheet shows how many attempts failed and when the last
successful sync was, or "Never synced".

Two more settings live outside the account sheet:

- To choose where new events go, open Settings, and under **Event preferences** tap **Default calendar**.
- To show or hide a calendar, turn it on or off in the navigation drawer, where calendars are grouped by account.

How far back sync goes and how often it runs apply to all accounts. Set them in
**Settings**, under **Sync** (**Sync lookback** and **Sync frequency**). See [Settings](../features/settings.md#sync) and [How sync works](./how-sync-works.md).

## Quick links

- [Settings](../features/settings.md): default calendar, sync lookback, appearance
- [How sync works](./how-sync-works.md): what offline-first means and when sync happens
- [Supported servers](./supported-servers.md): the full compatibility list and what each needs
- [Sync troubleshooting](../help/troubleshooting.md): if something isn't syncing

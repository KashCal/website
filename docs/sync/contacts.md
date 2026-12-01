---
sidebar_position: 5
title: Contact sync (CardDAV)
description: "Sync the contacts on your iCloud or CalDAV account with your phone in KashCal, both ways: names, numbers, emails, and photos. Two-way sync is in beta."
image: /img/social/docs/sync-contacts.png
---

# Contact sync

If your calendar account also keeps your contacts, KashCal syncs them both ways with
your phone's address book.

It works with accounts that serve contacts over CardDAV, such as iCloud and Nextcloud.

## Turning it on

1. Open **Settings**, tap **Calendar accounts**, then tap the account.
2. In the sync section, below the **Calendar** switch, find the **Contacts** row ("Sync this
   account's contacts") with its **Beta** badge. It shows on every iCloud and CalDAV
   account, even when the server doesn't offer CardDAV.
3. Turn it on. The first time, Android asks for permission to read and write your
   contacts. If you don't grant both, the switch stays off.
4. The first sync starts, and the account sheet shows "Syncing contacts for _account_".

The contacts show up in your Contacts app, in the dialer, and in other apps that read
contacts.

## What comes across

Contact sync carries:

- Names, including phonetic spellings, nicknames, prefixes, and suffixes
- Phone numbers and email addresses, each with its label (home, work, mobile, or a
  custom one)
- Postal addresses
- Job title, role, company, and department
- Instant-messaging handles
- Related people, such as a spouse, parent, or friend
- Websites, notes, and the groups a contact belongs to
- Birthdays and anniversaries
- Contact photos

## Two-way sync (beta)

When you edit, delete, or change the photo of a synced contact on your phone, KashCal
sends the change to your server at the next sync. Changes made on the server, or in
another app signed in to the same account, reach your phone at the next sync. If a
contact changes on the server before your edit goes up, the server's copy replaces
your edit.

If an edit lands wrong on the server, [report it](../help/report-a-bug.md).

## When contacts sync

- On the same schedule as calendar sync, set by **Sync frequency** in
  [Settings](../features/settings.md#sync). With **Manual only**, contacts sync only
  when you ask.
- When you pull down to refresh on a calendar view.
- When you tap **Sync Now** in the account sheet.

## If the permission is turned off

If you turn off KashCal's Contacts permission in Android settings, contacts stop
syncing. After the next contact sync, or when you tap **Sync Now**, the account sheet
shows "Contacts permission is off. Grant access to keep contacts syncing." Tap
**Grant access** to grant it again.

## Turning it off

Turn the **Contacts** row off and KashCal removes that account's contacts from your
phone. The account sheet shows one of:

- "Device contacts for _account_ removed"
- "Contact sync off for _account_. Contacts stay because another login still syncs
  them." Another login for the same address still syncs those contacts.
- "Contact sync off for _account_, but some device contacts may remain. Check the
  Contacts permission." The Contacts permission is off, so KashCal can't confirm the
  removal.

## Related

- [How sync works](./how-sync-works.md): offline-first, and when sync happens
- [Birthdays](../features/birthdays.md): show contact birthdays as calendar events
- [Privacy & Security](../privacy/overview.md): what leaves your phone

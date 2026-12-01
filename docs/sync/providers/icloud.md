---
sidebar_position: 1
title: "Connect iCloud Calendar to Android"
sidebar_label: "iCloud"
description: Connect your iCloud calendars to KashCal on Android. Two-way sync with your Apple ID and an app-specific password, shared calendars included.
image: /img/social/docs/sync-providers-icloud.png
---

import Screenshot from '@site/src/components/Screenshot';

# Connecting iCloud

## You need an app-specific password

<Screenshot src="/img/screenshots/icloud-sign-in.webp" alt="KashCal iCloud sign-in screen" align="right" caption="Sign in with your Apple ID and an app-specific password." />

iCloud doesn't accept your normal Apple ID password in third-party apps. You need an
app-specific password, which Apple creates for you. If the Apple ID or password is
wrong, sign-in fails with this message:

> Invalid Apple ID or app-specific password. Please check your credentials.

An app-specific password lets you sign in without sharing your main Apple ID
password. You can revoke it at any time without changing your main password.

## Create an app-specific password

1. Go to [account.apple.com](https://account.apple.com) and sign in with your Apple ID.
2. Open Sign-In and Security.
3. Choose [App-Specific Passwords](https://support.apple.com/102654).
4. Click Generate, then copy the password.

The password has 16 characters, shown as `xxxx-xxxx-xxxx-xxxx`. You can paste it with
or without the dashes.

The sign-in screen has steps for this too, under **What's an app-specific password?**

## Add the account in KashCal

1. Open **Settings**, tap **Calendar accounts**, then tap **Add iCloud**.
2. Enter your **Apple ID** email address.
3. Paste the app-specific password into **App-Specific Password**.
4. Tap **Sign In**.

KashCal finds all your calendars, including calendars others share with you, and
starts the first sync. A calendar shared with you as view-only is read-only in
KashCal.

You can connect one iCloud account this way. Once it's connected, **Add iCloud** no
longer shows. To add another Apple ID, see
[More than one iCloud account](#more-than-one-icloud-account).

## More than one iCloud account

Add each further Apple ID as a CalDAV account:

1. Create an app-specific password for that Apple ID, as described above.
2. Open **Settings**, tap **Calendar accounts**, then tap **Add CalDAV**.
3. Enter `caldav.icloud.com` as the **Server URL**. `icloud.com` and `www.icloud.com`
   don't work.
4. Enter the Apple ID's email address as the **Username** and its app-specific password
   as the **Password**.
5. KashCal fills in the **Display Name** from the username, such as
   `anna@icloud.com@iCloud`. Keep it or change it; no two accounts can share a name.
6. Tap **Connect**.

KashCal finds the Apple ID's calendars and adds all of them. To sync its contacts too,
turn on the account's **Contacts** switch (see [Contact sync](../contacts.md)); they
come from iCloud's contacts server. Add each Apple ID once, either with **Add iCloud**
or with **Add CalDAV**.

## Managing or removing the account

Tap the account under **Settings** → **Calendar accounts** to open its sheet. It has
rename, the **Calendar** and **Contacts** switches, **Sync Now**, **Discover New Calendars**,
**Change Password**, and **Sign Out**. See [Managing your accounts](../index.md#managing-your-accounts).
Contact sync has [its own page](../contacts.md).

Use **Change Password** to enter a new app-specific password. Signing out removes the
account's synced calendars from this device. Your events stay in iCloud.

### Signing in again

If KashCal can no longer read the saved password, for example after Android lost the key
that encrypts it, **Calendar accounts** no longer lists the iCloud account and shows
**Add iCloud** instead. Tap it. Your Apple ID is filled in. Enter an app-specific password
and tap **Sign In**. With the same Apple ID, KashCal reconnects the same account, with its
calendars and events, and turns its **Calendar** switch on.

## Trouble signing in?

- Use an app-specific password, not your Apple ID password.
- Enter the full email address of your Apple ID.
- Changing your Apple ID password revokes your app-specific passwords. Create a new one, then use **Change Password**.
- See [Sync troubleshooting](../../help/troubleshooting.md).

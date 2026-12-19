---
sidebar_position: 2
title: "Navigation, shortcuts, and the account hub"
sidebar_label: "Navigation & shortcuts"
description: Get around KashCal with the navigation drawer, the account hub, home-screen shortcuts, the Add event tile, search, and pull to sync.
image: /img/social/docs/calendar-navigation.png
---

import Screenshot from '@site/src/components/Screenshot';

# Navigation & shortcuts

## The top bar

- The menu icon opens the navigation drawer.
- The calendar icon showing today's date, next to the menu icon, jumps to today.
- The magnifier opens search.
- The round avatar opens the account hub.

When you're offline with a synced account, a cloud-off icon shows beside the magnifier.

## The navigation drawer

<Screenshot src="/img/screenshots/navigation-drawer.webp" alt="The navigation drawer with the views, then calendars grouped by iCloud, Nextcloud, Fastmail, Calendar Feeds, and Contacts" align="right" caption="Views first, then your calendars by account." />

Swipe in from the left edge, or tap the menu icon, to open the drawer. From here you can:

- Switch views: Insights, then Agenda, Day, 3 Days, Week, Planner, Month, Month (Full),
  and Year.
- From 1 December to 31 January, open your [year recap](../features/insights.md#your-year-recap)
  from the row below **Insights**.
- Show or hide calendars with their checkboxes. Calendars are grouped by account. **Contacts** (birthdays and anniversaries) and
  **Device calendars** (calendars from other apps on your phone) have their own
  sections. The device section appears only after you turn on
  [device calendars](../sync/device-calendars.md). **Offline**, KashCal's own
  calendars, comes last.
- See which calendars are muted: a bell-off icon follows the name. Every device calendar
  shows it while the switch on the **Device calendars** heading in **Calendar
  notifications** is off. See
  [Mute a calendar](../events/reminders.md#mute-a-calendar).
- **Settings**: opens Settings.
- **Help & docs**: opens the Get help section of this site in your browser.

## The account hub

<Screenshot src="/img/screenshots/account-hub.webp" alt="The account hub's Own your calendar and Privacy & Security sections" align="right" caption="Two of the hub's sections." />

Tap the round avatar at the top right of any calendar view to open the account hub, a
full-screen page for your accounts, the app's look, and your privacy settings.

Tap the large avatar at the top, or the pencil on it, to set up to two initials.

The hub has these parts:

- **Accounts & Settings**, an outlined button under the avatar that opens Settings, where
  you connect accounts and calendars.
- **Make it yours**, where you personalize the app:
  - **Theme:** **System default** follows your phone. **Light** and **Dark** pin it.
  - **Accent color:** the color that tints the app and your home-screen widgets.
    **Automatic** (the default) follows your Material You wallpaper colors, or KashCal
    Teal where Material You isn't available. You can also pick **KashCal Teal** or one of
    11 other swatches. **More colors** opens wheels with 92 named colors.
  - **App Icon:** keep **Default**, pick **Kash**, the KashCal mascot, or switch to the
    **Supporter** icon, a gold card with a heart, to show you've chipped in (or
    [would like to](https://kashcal.onekash.org/donate/)). **Default**, **Kash**, and
    **Supporter** keep the name KashCal on your home screen. **Supporter, labeled
    Calendar** shows the name Calendar. **Today's date** shows the day of the month on the
    home-screen icon, also named Calendar. It changes to the new date after midnight,
    once you've left KashCal. If you opened KashCal from that icon, it drops out of your
    recent apps when the icon changes. Changing
    the icon can restart the app. Notifications always use the default icon and name.
    On some launchers, such as Pear Launcher, the date icon drops off the home screen
    each day; see
    [Known limitations](../help/known-limitations.md#the-date-icon-is-a-different-icon-each-day).
  - **Widget theme** and **Widget accent:** leave both on **Follow app**, or pin the
    [home-screen widgets](../features/widgets.md) to Light or Dark and give them their
    own color. See
    [Widgets](../features/widgets.md#colors-and-theme-together-or-apart).
- **Own your calendar**, the things you do with your schedule:
  - **[Invites](../events/invites.md)**: invitations waiting on your reply. Their count
    shows on the row and on the top-bar avatar.
  - **[Recent changes](../sync/how-sync-works.md#recent-changes)**: what sync changed in
    your iCloud and CalDAV calendars over the last 7 days.
  - **Go to date**: jump to any date in the calendar.
  - **[Share availability](../features/share-availability.md)**: send someone your
    free times as plain text.
  - **[Print your week](./views.md#print-your-week)**: print a week of your calendar,
    as a grid, a list of every event, or both.
  - **[Manage tags](../events/tags.md)**: recolor, rename, and remove the tags you've
    used across your events.
- **Privacy & Security**, who can see your calendar and what it can reach:
  - **[App lock](../features/app-lock.md)**: a switch that makes KashCal ask for a
    strong biometric, such as your fingerprint, or your screen lock before it opens.
  - **App permissions**: every permission KashCal uses, why, and a link to its system
    setting.
  - **How your data stays yours**: opens the [Privacy & Security](../privacy/overview.md)
    page in your browser.
- **About**: opens a sheet about KashCal with the version at the bottom.
  **Help and guides** opens the Get help section of this site, **Source code** opens
  KashCal's code on GitHub, and **Support KashCal** opens the donate page, each in your
  browser. If no app can open the link, the sheet says "No app can open this link."

## App shortcuts

Long-press the KashCal icon on your home screen to jump to a task. Each shortcut has a
long name and a short one, which the launcher shows when it has less room:

- **Create new event** (**New Event**) opens the event form, starting at the next hour today. With
  [Smart event add](../events/smart-event-add.md) on, it opens the Smart event add
  box instead.
- **Go to today** (**Today**) opens KashCal on today's date.
- **Search events** (**Search**) opens search.

## Quick Settings tile

Add KashCal's **Add event** tile when you edit your Quick Settings tiles. It opens
KashCal the same way as the **Create new event** shortcut, from any screen.

## Searching

Open search from the magnifier in the top bar or the **Search events** app shortcut. Search
opens on **Upcoming**. Tap **Past** for events that have ended, or **Date** for this week,
this month, or dates you pick. See [Search](../features/search.md).

## Syncing on demand

Pull down on a calendar view to sync your accounts and refresh your calendar feeds. This
needs a network connection and an iCloud or CalDAV account. KashCal also syncs in the
background on a schedule you set. See [How sync works](../sync/how-sync-works.md).

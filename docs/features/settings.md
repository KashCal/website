---
sidebar_position: 2
title: "Settings: what each KashCal option does"
sidebar_label: "Settings"
description: Where to change KashCal's appearance, event defaults, sync and backup options, find troubleshooting tools, and what each setting does.
image: /img/social/docs/features-settings.png
---

# Settings

Tap the avatar in the top-right corner to open the [account hub](../calendar/navigation.md#the-account-hub), then tap **Accounts & Settings**. The sections below follow the screen's order.

## How the Settings screen works

- Tap a row with a value to open its options. Tapping an option saves it.
- Some switches have an info button (ⓘ). Tap it to read what the setting does.
- To find a setting, tap the search icon in the top bar and type in **Search settings…**. A section name, such as "appearance", finds the whole section.
- With a screen reader, each picker is announced as a group of radio buttons, with the selected option.

## Calendars & accounts

- **Calendar accounts:** connect iCloud or a CalDAV server, and manage the accounts you have. See [Sync & Accounts](../sync/index.md).
- **Birthdays & anniversaries:** show birthdays and anniversaries from your contacts. See [Birthdays](./birthdays.md).
- **Calendar feeds (ICS):** subscribe to holiday, sports, or school calendars by URL, or add the feeds saved on your iCloud or CalDAV account. See [Calendar feeds](../sync/ics-subscriptions.md).
- **Device calendars:** show calendars from other apps on your phone, with the **Enable** switch at the top of its screen. See [Device calendars](../sync/device-calendars.md).
- **Offline calendars:** create, rename, recolor, delete, and export KashCal's calendars that stay on your phone. See [Offline calendars](../sync/offline-calendars.md).
- **Calendar notifications:** turn each calendar's notifications on or off. The row shows **All calendars**, or how many calendars are muted. See [Mute a calendar](../events/reminders.md#mute-a-calendar).

## Appearance

Theme, accent color, app icon, and widget colors live in the account hub, not here. See [Settings in the account hub](#settings-in-the-account-hub).

- **Time format:** **System default**, **12-hour**, or **24-hour**. The default is **System default**.
- **Start week on:** **System default**, **Sunday**, **Monday**, or **Saturday**. The default is **System default**, which follows your phone's region.
- **Widget event limit:** how many events each day shows in the home-screen widgets. Choose 3, 5, 8, 10, or 15. The default is 5 per day.
- **Detailed widget rows:** show each event on two lines in the list widgets, the title above its start and end time, instead of one compact line. Off by default. See [Widgets](./widgets.md#two-lines-or-one).
- **Show week numbers:** add a week-number column to the Month view and the month widget. Off by default.
- **Full month grid lines:** draw lines between the days in Month (Full). Off by default.
- **Multi-day events in all-day strip:** in Day, 3 Days, Week, and Planner, show a timed event that crosses midnight and lasts 20 hours or more in the all-day strip at the top (the bands at the top of a Planner box), instead of with the timed events. Off by default.
- **Show declined events:** keep events you've declined on your calendar, dimmed with a strikethrough, instead of hiding them. Off by default.
- **Event emojis:** put an emoji before an event's title based on its words, such as 🎂 for "Birthday" or ✈️ for "Flight", in the calendar views and in the agenda, week, and upcoming widgets (the month widget shows plain titles). On by default.

## Event preferences

- **Default calendar:** where new events go unless you pick another. Tap to choose from the calendars you can write to, grouped by account. Read-only calendars, such as feeds, aren't listed.
- **Default event length:** how long a new event runs. Choose 15 minutes, 30 minutes, 1 hour, or 2 hours. The default is 30 minutes.
- **Timed event alert:** the reminder added to a new event that has a start time. The default is 15 minutes before.
- **All-day event alert:** the reminder added to a new all-day event. The presets are **No reminder**, **Day of event**, 1 day before, 2 days before, and 1 week before. Each preset alert fires at 9 AM. The default is 1 day before, at 9 AM.
- **Smart event add:** turns on the natural-language capture box, so you can type "Coffee with Kash tomorrow 3pm" and get an event. Off by default. See [Smart event add](../events/smart-event-add.md).
- **Suggest event titles:** as you type a title in the event form, suggests titles you've used before. On by default.

:::note[Setting a custom alert]
Both alert rows offer presets plus **Custom**, a duration wheel you confirm with **Done**.
A custom all-day alert can fire at a time other than 9 AM.
:::

## Sync

Notification permission, which reminders need, is on the **App permissions** screen in the account hub. See [Reminders](../events/reminders.md).

- **Sync frequency:** how often KashCal syncs in the background. Choose 15 or 30 minutes, 1, 6, 12, or 24 hours, or **Manual only** to sync only when you ask. The default is every hour.
- **Sync lookback:** how far into the past to sync events. Choose 3 months, 6 months, 1 year, 2 years, 5 years, or **All events**. The default is one year. Widen it if you need older history on the phone.
- **Change notifications:** post a notification when a background sync finds changes to your iCloud or CalDAV events. Off by default. See [Change notifications](../sync/how-sync-works.md#change-notifications).

See [How sync works](../sync/how-sync-works.md) for what happens during a sync.

## Backup & restore

- **Export calendars:** save any calendar KashCal keeps on the phone to an `.ics` file. See [Export to .ics](../sync/import-export.md#export-to-ics).
- **Automatic calendar backup:** save each offline calendar as an `.ics` file in a folder you choose, on a schedule. The row shows **Off**, or how often and to which folder. Off until you choose a folder. Once it's on, it runs every 12 hours by default and keeps 3 copies of each calendar. See [Automatic calendar backup](./backup-restore.md#automatic-calendar-backup).
- **Back up settings:** save your KashCal configuration to a JSON file.
- **Import events from file:** add events from an `.ics` file to a calendar you can write to.
- **Restore settings:** read your configuration back from a backup file.

See [Backup & restore](./backup-restore.md) for what each backup includes and what it doesn't.

## Troubleshooting

- **Sync history:** the sync sessions of the last 48 hours.
- **Force full sync:** download your iCloud and CalDAV calendars again. Greyed out when no iCloud or CalDAV account syncs.
- **Export debug report:** a text file of recent crashes, KashCal's own log, syncs, changes not yet sent, and setup, to send with a bug report.

See [Troubleshooting tools](../help/advanced-options.md) for how each one works.

## Settings in the account hub

These settings are in the [account hub](../calendar/navigation.md#the-account-hub), not on the Settings screen:

- Under **Make it yours**: **Theme**, **Accent color**, **App Icon**, **Widget theme**, and **Widget accent**. See [Widgets](./widgets.md#colors-and-theme-together-or-apart) for the widget colors.
- Under **Privacy & Security**: the **App lock** switch and the **App permissions** screen. See [App lock](./app-lock.md).

:::note[Material You colors]
With **Accent color** set to **Automatic**, KashCal uses your wallpaper's Material You colors. Pick any other accent and the app uses that color instead. Widgets use the app's accent while **Widget accent** is set to **Follow app**, the default.
:::

At the bottom of the Settings screen, tap the KashCal version line to open a short sheet about the app.

## Related

- [App lock](./app-lock.md): put a curtain over your calendar
- [Reminders](../events/reminders.md): notifications that survive a reboot
- [Sync & Accounts](../sync/index.md): connect and manage your calendars
- [Backup & restore](./backup-restore.md): back up your offline calendars, or move your settings to a new device

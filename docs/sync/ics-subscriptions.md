---
sidebar_position: 6
title: Calendar feeds (ICS subscriptions)
description: Subscribe to ICS calendar feeds in KashCal, such as public holidays, team schedules, and sports fixtures, and set how often each one refreshes.
image: /img/social/docs/sync-ics-subscriptions.png
---

import Screenshot from '@site/src/components/Screenshot';

# Calendar feeds (ICS subscriptions)

A calendar feed is a calendar someone else keeps up to date: public holidays, your team's
fixtures, school terms, release dates. Feeds are read-only ICS links, not paid
subscriptions.

## Add a holiday calendar

1. Open Settings → **Calendar feeds (ICS)**.
2. Tap **Add holiday calendar**.
3. Search for your country and tap it.

KashCal checks that the feed can be reached, then subscribes. The catalog has 86 feeds
for 77 countries, and seven countries come in more than one language. Countries you
already follow are marked **Added**.

:::note[Where these come from]
The holiday calendars are Mozilla Thunderbird's public holiday feeds, licensed under
CC BY-SA 3.0. KashCal fetches them from thunderbird.net and doesn't host them.
:::

## Add any other feed

<Screenshot src="/img/screenshots/add-feed.webp" alt="Adding a calendar feed subscription in KashCal" align="right" caption="Paste a feed URL, then set how often it refreshes." />

For a feed that isn't in the holiday catalog, such as a sports schedule or your school's
term dates:

1. Open Settings → **Calendar feeds (ICS)**.
2. Tap **Add ICS Calendar**.
3. Paste the feed's address into **Calendar URL**. It starts with `http://`, `https://`,
   `webcal://`, or `webcals://`.
4. Tap **Fetch Calendar**. KashCal shows how many events it found, for example "Found:
   42 events", or the error if the feed can't be read.
5. Check the name KashCal filled in from the feed. To change the color, tap **Color:**.
6. Tap **Add**.

**Add** stays disabled until the fetch succeeds. Every feed starts with a daily refresh;
to change it, edit the feed after you add it (see [How often feeds refresh](#how-often-feeds-refresh)).
If you already follow the URL, KashCal shows "Already subscribed to this URL".

### webcal:// links

Google Calendar, Apple Calendar, and many holiday and sports sites have a Subscribe or
Add to Calendar button that hands your phone a `webcal://` link. Tap one and open it
with KashCal. The add sheet opens with the URL filled in. Tap **Fetch Calendar**, then
**Add**.

### Feeds on your home network

On Android 17 and newer, KashCal needs your permission to reach a feed at an address on
your own network, such as `192.168.1.10`. When a feed's URL points to one, or the fetch
fails to connect, the add sheet shows a **Local network access needed** banner. Tap
**Allow access** to grant it, or **Not now** to hide the banner.

## Add a feed from your account

Your iCloud or CalDAV account can hold calendar feeds you subscribed to in another app.
To add them to KashCal:

1. Open Settings → **Calendar feeds (ICS)**.
2. Tap **Add from account**. The button shows when you have an iCloud or CalDAV account
   in KashCal.
3. The sheet has a section for each of those accounts, with its name and a shortened
   email such as `s***@example.com`. Each feed shows its color, its name (or the site
   when it has none), and the site that hosts it.
4. Turn on a feed's switch to add it.

The feed gets the server's name and color (KashCal picks a color if the server gave
none) and starts with a daily refresh. If its first
download fails, it's still added, and its row shows the error.

Turning a feed's switch off removes every feed with that address, however you added it,
with its events. There is no **Undo**.

A section shows **No calendar feeds found** when the server lists no feed with a web
address KashCal can use, and **Couldn't load calendar feeds** when the request fails, for
example when the server can't be reached, doesn't answer, or refuses the sign-in. Tap
**Retry** to ask that server again. Feeds you add here keep working if you remove the
account.

## How often feeds refresh

Each feed has its own refresh interval:

- Every hour
- Every 6 hours
- Every 12 hours
- Daily (the default)
- Weekly

To change it, tap the feed's row, pick an interval under **Sync Interval:**, then tap
**Save**. Weekly is enough for a holiday calendar; a feed that changes during the day
suits a shorter interval.

To refresh every feed that isn't paused, pull down on a calendar view. This needs a
network connection and a connected iCloud or CalDAV account. Without an account, it shows
"No sync accounts configured" and refreshes nothing. Opening KashCal doesn't refresh
feeds.

## Feeds are read-only

Events from a feed show up alongside your other calendars. You can't edit them in
KashCal.

## What a refresh changes

Each refresh makes the feed's calendar match the feed.

When KashCal can't save one or more of a feed's events, the feed's row says in red how many were
left out, for example "3 events weren't saved, including “Team sync”."

When a refresh fails, the events from the last good refresh stay, and the feed's row
shows why in red, in KashCal's language. For example:

- "That URL doesn't look like a calendar feed."
- "The server didn't send a valid feed."
- "This feed's server refused access."
- "Server returned an error (404). Please check the URL."
- "This calendar feed is too large to download."
- "This feed's events couldn't be shown." The feed has events, but KashCal can't read
  any of them.
- "Connection failed. Please try again."

Any other error shows in English, as KashCal recorded it.

## Manage or remove a feed

<Screenshot src="/img/screenshots/calendar-feeds.webp" alt="The Calendar Feeds screen with four feeds, each with its last refresh and a switch" align="right" caption="Each feed with its last refresh and a switch." />

Each feed is a row on the **Calendar Feeds** screen:

- Pause a feed: turn off the switch on its row. The row shows **Sync paused**.
  KashCal stops refreshing the feed. Its events stay on your calendar, and their
  reminders still fire. To silence them,
  [mute the feed's calendar](../events/reminders.md#mute-a-calendar). To hide them, turn
  the calendar off in the navigation drawer. Turn the switch back on to refresh the feed.
- Refresh a feed: tap the refresh button on the row to fetch its events without
  waiting for the next scheduled refresh.
- Edit a feed: tap the row to change its name, color, or refresh interval.
- Remove a feed: swipe the row left (right in a right-to-left language) to show a red
  **Delete** button, then tap it. KashCal shows "Subscription removed". Tap **Undo** to
  keep the feed. Otherwise, when the message closes, KashCal deletes the feed's calendar
  and its events. With TalkBack, **Delete** is an action on the feed's row.

## Where to find feeds

National holiday services, sports teams, school districts, and event sites publish ICS
links. Copy the feed's link and paste it into KashCal.

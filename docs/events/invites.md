---
sidebar_position: 8
title: "Invites: reply to meeting invitations"
sidebar_label: "Invites"
description: "Every meeting invitation waiting on your reply, in one list on Android: answer Yes, Maybe, or No on each card, and get a notification when a new one arrives."
keywords: [invites, invitations, RSVP, pending invitations, meeting requests]
image: /img/social/docs/events-invites.png
---

import Screenshot from '@site/src/components/Screenshot';

# Invites

**Invites** lists every invitation still waiting on your reply.

Tap the avatar in the top-right corner to open the
[account hub](../calendar/navigation.md#the-account-hub), then tap **Invites**. When an
invitation is waiting, a count shows on the row and on the avatar. Above 99 it reads
99+.

## What shows up

An event is on the list when all of these are true:

- You're a guest and haven't replied yet.
- The event has an occurrence in the future.
- You're not the organizer.

## Get notified

When a sync brings in an invitation you haven't answered, KashCal posts a notification
with the event title and "From" the organizer, followed by "Tap to respond". Tap it to
open the event and reply there. The notification clears when you reply.

These notifications use their own Android channel, **Event Invitations**. Turn that
channel off in Android's notification settings to stop them without muting reminders.
An invitation in a [muted calendar](./reminders.md#mute-a-calendar) doesn't notify.

To add an invitation you received as a file,
[import it](../sync/import-export.md#import-an-ics-file).

## Reply

<Screenshot src="/img/screenshots/invites.webp" alt="Invites listing three invitations, each with its date and time, title, organizer, place, and Yes, Maybe and No" align="right" caption="Every invitation waiting on you." />

Each card shows the date and time, the event title, who invited you, and the location
if there is one. A colored dot marks the calendar it's in. For events today or
tomorrow, the card shows **Today** or **Tomorrow** in place of the date.

Tap **Yes**, **Maybe**, or **No**. The card leaves the list, and KashCal starts a sync
that sends your reply to your calendar server. For a repeating event, your reply covers
the whole series.

You can also reply from the event itself, where it asks **Going?** See
[Scheduling & invitations](./attendees.md#responding-to-invitations).

Tapping **No** also cancels the event's reminders.

When nothing is left, the list shows:

> All caught up

Tap that message to close the list.

## Related

- [Scheduling & invitations](./attendees.md): invite people to your own events
- [Reminders](./reminders.md): alerts for the events you accept
- [Known limitations](../help/known-limitations.md): which accounts support scheduling

---
sidebar_position: 6
title: "Report a bug: what to check and include"
sidebar_label: "Before you file a bug"
description: "Report a KashCal bug on GitHub: what to check first, what to include, such as a debug report from Settings, and the Bug Report form to use."
image: /img/social/docs/help-report-a-bug.png
---

# Before you file a bug

Found something broken? Thanks for reporting it. A clear report gets fixed faster, so
go through this checklist first.

## Check these first

- [ ] I've read the [FAQ](./faq.md).
- [ ] I've tried the steps in [Troubleshooting](./troubleshooting.md).
- [ ] I've checked [Known limitations](./known-limitations.md) to confirm this isn't expected behavior.
- [ ] I've installed any available KashCal update.
- [ ] I've searched [existing issues](https://github.com/KashCal/KashCal/issues) to see if it's already reported.

## What to include

The more of this you give, the better:

1. What happened, and what you expected instead.
2. Steps to reproduce: the exact sequence that causes it.
3. How often it happens: every time, or only sometimes?
4. Your KashCal version. It's the line that starts with "KashCal v" at the bottom of Settings.
5. Your Android version and device model.
6. Where you installed KashCal from: Google Play, F-Droid, IzzyOnDroid, Obtainium,
   GitHub Releases, or your own build.
7. For a crash or a sync problem, a debug report from **Export debug report** in
   Settings, and which calendar service is involved (iCloud, Nextcloud, and so on). See
   [Capturing logs for a bug report](./troubleshooting.md#capturing-logs-for-a-bug-report).
   Never include your password or full email address.
8. Screenshots, if they help show the problem.

:::warning[Protect your privacy]
Never put passwords, app-specific passwords, or full account details in a public bug
report. Describe the provider ("an iCloud account") instead of pasting credentials.
A debug report includes event titles, calendar names, and contact names, so send it by
email rather than posting it. The copied sync history includes your calendar names, so check
it before you paste it.
:::

## Where to file it

Open an issue on the
[KashCal GitHub issue tracker](https://github.com/KashCal/KashCal/issues) and choose
the Bug Report form.

KashCal is open source, and the issue tracker is the one place where bugs are triaged
and fixed.

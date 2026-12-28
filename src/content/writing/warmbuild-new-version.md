---
title: "Warmbuild: a new version"
description: "Warmbuild runs fewer tests per pull request, runs everything less often, and works on a Mac without CI."
publishDate: 2026-12-28
tags: ["ios", "build-systems", "testing"]
featuredLink:
  title: "Warmbuild changelog"
  host: "warmbuild.dev/docs/changelog"
  href: "https://warmbuild.dev/docs/changelog/"
  text: "What changed in the new version."
---
Warmbuild can run only the tests a pull request can affect. It looks at which files you changed and which tests can reach them, and runs just those, so a small change doesn't run the whole suite. When it can't tell, it runs everything, and the default branch always runs everything, so a test skipped by mistake shows up one push later.

This version falls back to running everything less often. A commit that only touched a TestFlight workflow used to run all 2,891 tests of that app and now runs none. An optional mode compares each push with the last one whose tests passed, so a push reruns only what changed since. In CI, the Swift package cache now also works through symlinked folders.

Not everything needs CI, though. If you don't want to set that up, Warmbuild also works on your Mac alone: it can build your project in the morning while the Mac is idle, so the first build of the day starts warm, and an archive after a Release build can reuse what the build compiled.

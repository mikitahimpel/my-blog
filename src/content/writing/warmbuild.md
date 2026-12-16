---
title: "Warmbuild: a shared compilation cache for Xcode"
description: "Why I built a cache so many agents can build one iOS app at once, and what it did to local and CI builds."
publishDate: 2026-12-02
tags: ["ios", "build-systems", "agents"]
featuredLink:
  title: "Warmbuild"
  host: "warmbuild.dev"
  href: "https://warmbuild.dev"
  text: "Shared compilation cache for Xcode. Free for open source and during the beta."
---
Lately I've been working on an iOS pet project and came to a few conclusions.

My M1 Mac is out of date and I need a new one. I run a lot of agents at the same time. They constantly build the app and run tests on simulators, and the Mac can't keep up.

GitHub's free runners for open source are slow, and that's one more bottleneck. Every agent's change goes through CI, so nothing gets merged without checks that could break the work of other agents. And every run builds the whole app from scratch.

As I usually do, I started digging into how to optimize it and found some new things in Apple's platform that help. So I made one more project: Warmbuild.

Now my Mac does about half the work per build, so many agents can build at the same time without killing it. And my CI builds are about 2× faster.

It's free for open source and during the beta. Would love to hear your feedback.

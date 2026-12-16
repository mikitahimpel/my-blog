---
title: "Nix makes sense with agents"
description: "My whole setup lives in one repo, so an agent can read how my computers work and I can see every change in a diff."
publishDate: 2026-12-09
tags: ["nix", "agents", "tooling"]
---
I recently discovered Nix for myself, and with agents it makes so much sense.

Nix is a package manager for Mac and Linux where you declare everything you need in a config, instead of installing things one by one.

My whole setup is now one repo: apps, CLIs, libs, settings, skills, hooks, even the small tools I wrote with AI. An agent can open it and understand how my computer works. It's like a doc that can't go out of date, because the setup is built from it.

My PC with WSL lives in the same repo: agents, Blender, AI models for images, CI runners. So when an agent connects to it, it already knows the whole setup. And even when I'm working on my Mac, the agent can decide to run something on the PC, because it knows what's there.

Same with my pet projects. I declare everything a project needs, and it's all there when I come back to it in three months. No "what did I install to make this work?" And an agent can often get it running on the first attempt.

I'm not good at Nix syntax, and I don't need to be. Claude writes it, I check the diff.

And moving to a new machine stops being scary, because everything is declared.

My personal opinion: declarative tooling and coding are the future. Agents love them. They can read the whole state in one place, change it, and you see exactly what changed in the diff.

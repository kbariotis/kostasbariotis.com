---
title: 'How I set up MCPs for my personal assistant'
path: '/how-i-set-up-mcps-for-my-personal-assistant/'
date: '2026-11-18'
tags: AI, MCP
draft: false
---

I've been slowly giving my AI assistant a few useful tools. Being careful so it doesn't ruin my life when it takes initiatives, I only allow it to reach my stuff when it makes sense. These are the MCP servers I have set up so far.

## Starting with Gemini

I use the Gemini web app as my main interface. It came with my Google One subscription, so I decided to give it a go and I sticked to it.

I also tried to experiment with autonomous assistants of all sorts like OpenClaw, Hermes, and the likes but I always found them too risky and unreliable for my personal use. Learning curve was also pretty steep.

## Keeping an eye on my investments

The first MCP server I added lets me check on my investments. They provided a hosted MCP server, so I didn't have to do much to get it working. I wanted to ask about my portfolio and positions without logging into another app every time I got curious about something.

It's a small thing, but I actually use it. I'm not trying to trade through the assistant. I just want to keep an eye on my investments and ask questions in the same place I do everything else.

## A sandbox on a cheap Hetzner box

Sometimes I stumble upon interesting polls/discussions on HN ([here's one](https://news.ycombinator.com/item?id=50977627)). I wanted to ask Gemini about it, so I fired it up and told to read the thread and bring up the top discussed topics. It came back, in a true LLM fashion, with a short list and at they very end was mentioning that it couldn't read the whole thread, so it only took into account the top 100 comments. I was dissapointed.

So I thought that a sandbox where the assistant could run scripts, work with more data, and browse the web in ways the built-in tools can't, would be super handy. Much like a local harness can do.

I looked for a cheap hosted option for occasional use, but couldn't find anything simple enough. So I went with a cheap CAX11 from Hetzner. I installed [NVIDIA OpenShell](https://github.com/ai-openshell/openshell) on it and gave it access to my GitHub account.

![Permissions check for executing the sandbox](./sandbox-exec.png)

In front of it, I've setup a [FastMCP](https://gofastmcp.com/) gateway that exposes the necessary tools. One caveat of OpenShell is that restricts any network egreess by default. The gateway exposes two tools for creating a sandbox:

- one with no network access, except from the known package registries so it can install dependencies, has access to GH and can clone and run my projects
- and one where the agent decides which hosts the sandbox can access. That is being used to let it access HN, crawl it and then perform some analysis

## Email with Purelymail

I have a few domains outside Gmail that recently I moved their email to [Purelymail](https://purelymail.com/). It's the simplest SMTP/IMAP setup I've tried and I loved it.

So I wanted the assistant to reach those inboxes too, so I wrote a small FastMCP server on the same Hetzner box. It talks to Purelymail over IMAP and SMTP. It can read my email, write new messages, and save drafts (no, it cannot send any).

![Personal mail](./purelymail.png)

## No more admin panels

These days I use [MCP Toolbox for Databases](https://github.com/googleapis/mcp-toolbox) a lot, especially for my personal projects. It gives me direct and safe access to the databases of my personal projects. I've set up predefined actions for my processes, so I don't need to talk SQL to it. If I want to look up a record, check some data, or make a small change, I just ask. It saves me from building and maintaining a dashboard I don't really need.

## The new era

AI assistants are here to stay and setting up my personal MCPs has been an eye opening experience.

It's one thing to be witnessing AI based automations on business environments and another thing to actually bringing that to my every day life.

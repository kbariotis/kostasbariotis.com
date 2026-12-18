---
title: "How I set up MCPs for my personal assistant"
path: "/how-i-set-up-mcps-for-my-personal-assistant/"
date: "2026-11-18"
tags: AI, MCP
draft: false
---

I've been slowly giving my AI assistant a few useful tools. Not so it can run my life. I just want it to reach my stuff when it makes sense. These are the MCP servers I have set up so far.

## Starting with Gemini

I use the Gemini web app as my main interface. It already works with the rest of Google, so my calendar, docs, and that kind of context are just there. That saves me from explaining basic things all the time. MCP is how I connect everything outside Google.

## Keeping an eye on my investments

The first MCP server I added lets me check on my investments. They provided a hosted MCP server, so I didn't have to do much to get it working. I wanted to ask about my portfolio and positions without logging into another app every time I got curious about something.

It's a small thing, but I actually use it. I'm not trying to trade through the assistant. I just want to keep an eye on my investments and ask questions in the same place I do everything else.

## A sandbox on a cheap Hetzner box

I also wanted a sandbox where the assistant could run scripts, work with more data, and browse the web in ways the built-in tools can't.

I looked for a cheap hosted option for occasional use, but couldn't find anything simple enough. So I went with a cheap CAX11 from Hetzner. I installed [NVIDIA OpenShell](https://github.com/ai-openshell/openshell) on it and gave it access to my GitHub account.

It's a small box, but it does enough. The assistant can run simple scripts, handle more involved work, and open pull requests. I mostly use it when I need it to go through a lot of data or search the web more freely. Opening a PR is also a nice checkpoint. I can look at the work before it goes anywhere.

## Email with Purelymail and FastMCP

I have a few domains outside Gmail. Recently I moved their email to Purelymail. It's the simplest SMTP/IMAP setup I've tried, the service has been great, and it's very cheap.

I wanted the assistant to reach those inboxes too. So I wrote a small FastMCP server on the same Hetzner box. It talks to Purelymail over IMAP and SMTP. It can read my email, write new messages, and save drafts.

The draft part is important to me. I can ask it to write a reply, but it won't send anything on its own. I open the draft, check that it sounds like me, and send it myself. For me, reading and writing drafts covers almost everything I need.

## No more admin panels

I also stopped building backend admin panels for my personal projects. For a small side project, an admin panel is usually just a bunch of screens for adding, editing, and deleting data that I barely touch.

These days I use [MCP Toolbox for Databases](https://github.com/googleapis/mcp-toolbox) instead. It gives the assistant direct access to the database. I've set up predefined actions for my processes, so I don't need to talk SQL to it. If I want to look up a record, check some data, or make a small change, I just ask. It saves me from building and maintaining a dashboard I don't really need.

## What I learned

This setup is simpler than it sounds. I use Gemini because it works well with Google, and MCP fills in the rest. Each tool stays small: one watches my investments, one runs code and opens PRs, one reads email and writes drafts, and one talks to the database. A cheap VPS is enough for both the sandbox and the email server, and not every internal tool needs a UI. Sometimes an MCP server is a better fit than an admin panel you have to build and maintain.

I also try to keep myself in the loop. Drafts don't get sent automatically, and code comes in as a pull request. It's easier to trust the setup when I can see what's about to happen.

I'm still experimenting, so this list will probably change. But right now it feels like a good setup: one assistant, a few small tools, and a cheap server doing the messy part.

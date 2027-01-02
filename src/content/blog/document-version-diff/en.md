---
slug: how-to-compare-two-versions-of-a-document
title: "How to Find What Changed Between Two Versions of a Document (Contracts, Notices, Drafts)"
description: "When someone says 'I only changed the date', how do you check? Compare line, word and character level, with a worked lease example and a pre-check list."
date: 2027-01-02
cover: ./images/cover.jpg
coverAlt: "Original and edited text side by side, with a changed rent digit and a changed late-fee line highlighted"
tags: [diff checker, compare text, contracts, productivity]
---

Someone sends an updated document and says, "I only changed the date." Reading it again from top to bottom rarely proves that. A single digit, or "none" turning into "after 7 days", is easy to miss because **your eyes fill in what you remember from the original**. Pasting both versions into a **text comparison (diff) tool** shows exactly what was added or removed, and takes a couple of minutes.

> 💡 **Try it now** Paste the original and the edited text into the [text compare tool](/en/text-compare/). It runs in your browser, so nothing you paste is uploaded.

## Pick a comparison level: line, word or character

The same two texts look different depending on the level you compare at.

| Level | Best for | What you see |
|---|---|---|
| **Line** | Contract clauses, lists, config files, code | Whole changed lines |
| **Word** | Rewritten sentences or paragraphs, announcements | Only the changed words |
| **Character** | Short strings where one character matters: numbers, names, addresses | Only the changed characters |

A quick routine: start at **line level** for the overall picture, then look at the changed lines at **word or character level**.

## A worked example

Say a landlord sends a lease renewal. The text below is made up for illustration.

**Original**

```
Rent: $800
Due: the 5th of each month
Late fee: none
Term: 12 months
```

**Edited**

```
Rent: $850
Due: the 5th of each month
Late fee: applies after 7 days
Term: 12 months
```

At line level, **lines 1 and 3** of the four are flagged. At character level, "$800" versus "$850" shows that **one digit in the middle** changed — exactly the kind of edit a quick read-through can skip.

## Before you compare

1. **Paste both texts in the same form.** Copying one from a PDF and the other from a word processor can change line breaks, so everything looks different.
2. **Turn off differences you don't care about.** Options to ignore case or whitespace leave only meaningful edits.
3. **Read around each change.** Whether a flagged change alters the meaning is your call.
4. **Check tables and images separately.** Numbers inside images or tables that don't copy as text won't show up.

> ⚠️ **Warning** A diff tells you *where* something changed, not whether the change is good or bad for you. For contracts and other documents that matter, read the changed clauses yourself and ask a professional if needed.

## When this helps most

- Checking that a **revised contract or terms document** matches the original apart from what was announced
- Reviewing only the changed sentences in a **report or announcement** a teammate edited
- Comparing several **tailored versions of a résumé or cover letter**
- Spotting one-line differences in config files, lists or code

> 💡 **Tip** Word processors usually have change-tracking and version history, which lets the person editing leave a record. If the file you received has none, comparing the two texts is the simplest check.

## FAQ

### Why does another tool show slightly different results?

The tool keeps the longest parts the two texts share in the same order and marks the rest as removed or added. After heavy rewrites, the same result can be displayed in several ways, so tools may differ a little.

### Is what I paste stored anywhere?

Kitwise's text compare works inside your browser and doesn't store or send what you enter. Still, it's a good habit to delete sensitive details like ID or account numbers before comparing.

### It says my text is too long

Matching very long texts word by word or character by character needs a lot of memory. Compare at line level first, or split the text into parts.

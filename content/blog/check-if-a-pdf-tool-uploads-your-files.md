---
title: How to check if a PDF tool uploads your files
description: Two ways to find out if an online PDF tool sends your file to a server. Turn off your Wi-Fi or watch the network tab. It takes about a minute.
topic: Is it safe
tool: compress
published: 2026-12-22
updated: 2026-12-30
related: is-it-safe-to-upload-pdfs-online, is-ilovepdf-safe-for-sensitive-documents, why-is-my-pdf-so-large
---

Open the tool, turn off your Wi-Fi and try to use it. If it finishes the job, your file didn't need to go anywhere. If it gets stuck or shows an error, it probably needs a server.

Plenty of PDF sites now say your files never leave your device. Some of them mean it. Here's how to tell without taking anyone's word for it, including mine.

## The Wi-Fi test

Use a PDF you don't mind losing control of, like a manual. Don't test with your passport.

1. Open the tool's page and wait until it has fully loaded.
2. Turn off Wi-Fi. On a phone, turn on airplane mode so mobile data is off too.
3. Add your test PDF and run the tool.
4. Download the result and open it.

If you get a working file, the work happened on your device.

A tool can fail this test and still be private. Some load part of their code only when you press the button, so they need the connection at that moment. If it fails, try the next test before you rule it out.

## The network test

This one shows you what the page sends while you're still online. The steps are for Chrome on a computer. Edge is almost the same, and Firefox and Safari have a similar panel.

1. Open the tool's page.
2. Press Command, Option and J on a Mac or Control, Shift and J on Windows, then click the **Network** tab.
3. Keep that panel open, because Chrome [only records while it's open](https://developer.chrome.com/docs/devtools/network).
4. Add your test PDF and run the tool.
5. Look at the new rows that appear.

Rows for scripts, fonts and images are the page loading its own parts. What you're looking for is a request that sends something. Click a row, open **Headers** and look at the request method. `GET` usually means the page is fetching something. `POST` or `PUT` means it's sending something.

If there's a `POST` or `PUT`, open its **Payload** tab or look for `Content-Length` under the request headers. With a 5 MB test file, an upload shows up as something close to 5 million bytes. A few hundred bytes is more likely to be analytics. That isn't your file, though it does tell you the site is tracking what you do.

## What these tests can't tell you

They only show what happened this time. A site can change its code tomorrow, so repeat the test if the file really matters.

A page could also hold on to your file and send it when you're back online. I've no reason to think that's common, but you can rule it out by closing the tab before you turn the Wi-Fi back on. For something very sensitive, a desktop app on a computer that's offline is a better choice than any website.

## Two more signs worth a look

**The code is public.** If a tool is open source, someone can read what it does. You still have to trust that the site runs the same code, so treat it as a good sign and not as proof.

**The site limits its own connections.** A site can send your browser a Content Security Policy, which is a list of places the page is allowed to contact. You'll find it in the network tab by clicking the first row and looking under the response headers. If `connect-src` lists only the site itself, the browser will block scripts on the page from sending data to other companies this way.

## How Safe PDF does on both

Load the [home page](/) and wait for the label that says it works with the Wi-Fi off. That appears once every file is saved in your browser. Then disconnect and use any of the five tools.

In the network tab you'll see the page fetch its own files from safepdf.dev, plus a few small requests to Google Analytics, which counts visits. Those carry the page address, not your file. You shouldn't see your PDF being sent. There's no server on the other end to receive it, and the [code is on GitHub](https://github.com/utkarsh301093/safepdf) if you'd like to look.

## Common questions

### Does "secure" or "encrypted" mean my file isn't uploaded?

No. It usually means the file is encrypted while it travels to the server. The upload still happens.

### Can I run these tests on a phone?

The Wi-Fi test works well with airplane mode. The network test needs a computer.

### Why do most tools upload at all?

Some jobs are hard to do in a browser, such as turning a PDF into an editable Word file. Very large files can also be too much for a phone. For compressing, merging and splitting, a browser is usually enough.

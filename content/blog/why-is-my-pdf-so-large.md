---
title: Why is my PDF so large?
description: Scanned pages and big photos are usually what makes a PDF large. How to find out what's taking the space and make it smaller without ruining it.
topic: Smaller PDFs
tool: compress
published: 2026-12-22
updated: 2026-12-22
related: combine-pdfs-without-adobe, hidden-information-in-pdfs, check-if-a-pdf-tool-uploads-your-files
---

It's almost always the images. A page of typed text takes very little space, while a scanned page is a photograph of that same text and can be hundreds of times bigger. If your PDF came from a scanner, a phone or a slide deck full of pictures, that's where the size is.

## A scanned page is a photo

A quick calculation shows how fast this adds up. An A4 page scanned at 300 dots per inch is about 2,480 by 3,508 pixels, or 8.7 million in total. In color, that's 26 MB before any compression.

Scanners compress pages when they save them, so you won't see 26 MB for each one. How well they do it varies a lot. That's why a 10-page scan can be 2 MB from one app and 40 MB from another.

## How to tell what's in yours

Open the PDF and try to select a sentence with your mouse.

If you can't select anything, each page is an image and the file should shrink a lot. If you can select the text, look at the pictures next. A few photos straight from a phone can outweigh everything else in the document.

If it's nearly all text and still large, look at these.

- **Fonts.** A PDF can carry its own copy of each font so it looks right everywhere. Fonts for Chinese, Japanese and Korean are especially big.
- **Leftovers from editing.** Some programs add changes to the end of the file and keep the old version in there too.
- **Drawings.** Maps and technical plans can have hundreds of thousands of tiny lines.
- **Attachments.** Whole files can sit inside a PDF without being on any page.

## Make it smaller without ruining it

Start with the gentlest option and stop as soon as the file is small enough.

**Take out pages you don't need.** It costs no quality at all, and people often forget about it. If the form asks for 2 pages of a 30-page document, [split those out](/split) and send only them.

**Try a light compression.** In Safe PDF, the Low level of [Compress](/compress) rewrites the file more efficiently and leaves your text and pictures as they are. It helps most with untidy files. It won't do much for a scan.

**Then lower the image quality.** Medium and High can turn each page into one image, at 100 and 72 dots per inch. A page at 100 has a ninth of the pixels of the same page at 300. The catch is that you can't select or search the text on those pages any more, and small print gets softer. For a scan you couldn't select from anyway, you aren't giving up much.

**On a Mac, you can use Preview.** Choose File, then Export, then Reduce File Size in the Quartz Filter menu. Apple's own guide warns that the result [may be of lower quality](https://support.apple.com/guide/preview/prvw1509/mac), so keep the original and compare the two.

## How small does it need to be?

For email, a personal Gmail account can send [up to 25 MB](https://support.google.com/mail/answer/6584) of attachments. Above that it switches to a Google Drive link. The person receiving it may have a lower limit, so I'd aim for less than 10 MB.

Forms for visas, jobs and rentals tend to be stricter and often want 2 MB or less. If a scan won't go that low and still be readable, scan it again in black and white or grayscale at 150 to 200 dots per inch. A fresh scan with the right settings usually looks better than a large one squeezed hard.

## Common questions

### Why did my PDF get bigger after compressing?

It was probably well compressed already, so rewriting it added more than it saved. Safe PDF checks for this and tells you if it can't make the file smaller.

### Does zipping a PDF make it smaller?

Rarely by much. The images inside are already compressed, so there's little left to squeeze.

### Will compressing a PDF remove its signature?

It breaks a digital signature, because the file has changed. A picture of a signature stays where it is. There's more in [Can you edit a signed PDF?](/blog/edit-a-signed-pdf)

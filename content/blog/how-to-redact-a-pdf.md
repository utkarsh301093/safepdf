---
title: How to redact a PDF properly, for free
description: A black box over text doesn't delete it. How to redact a PDF so the words are really gone, with free tools on a Mac or any computer, and how to check.
topic: Hidden information
tool: images
published: 2027-01-01
updated: 2027-01-01
related: hidden-information-in-pdfs, check-if-a-pdf-tool-uploads-your-files, is-it-safe-to-upload-pdfs-online
image: /covers/how-to-redact-a-pdf.png
imageAlt: How to redact a PDF properly. A bank statement with a black box over the account number and a label that says nothing is left under the box.
---

Most redactions that go wrong aren't hacked. Someone draws a black box over a line, sends the PDF and the person on the other end copies the text and pastes it somewhere else. The words were under the box the whole time. A proper redaction deletes the words first and only then draws the box. You can do that for free on any computer. Safe PDF is this site's own tool and it doesn't have a redaction tool yet, so this guide sends you to other apps where they do the job better and shows where Safe PDF still helps.

<figure class="sp-fig rd-hero" aria-labelledby="rd-hero-cap">
<svg viewBox="0 0 960 540" role="img" aria-label="Animation in three scenes. First, a black box slides over an account number on a bank statement page. Second, the text on the page is copied and pasted into a note, and the full account number shows up in the note in red. Third, the number is deleted from under the box before it is drawn, and pasting the page into the note now shows nothing after the word Account.">
<rect x="70" y="110" width="400" height="380" rx="12" class="page"/>
<text x="100" y="156" class="hd">Bank statement</text>
<rect x="100" y="176" width="260" height="12" rx="6" class="bar"/>
<rect x="100" y="198" width="200" height="12" rx="6" class="bar"/>
<text x="100" y="262">Account</text>
<g class="under"><text x="196" y="262" class="num">4471 0093 2215</text></g>
<rect x="190" y="238" width="190" height="34" rx="3" class="box"/>
<rect x="100" y="300" width="300" height="12" rx="6" class="bar"/>
<rect x="100" y="322" width="240" height="12" rx="6" class="bar"/>
<rect x="100" y="344" width="280" height="12" rx="6" class="bar"/>
<rect x="100" y="386" width="140" height="12" rx="6" class="bar"/>
<rect x="100" y="408" width="190" height="12" rx="6" class="bar"/>
<rect x="560" y="200" width="340" height="200" rx="12" class="note"/>
<rect x="560" y="200" width="340" height="34" rx="12" class="ntop"/>
<rect x="560" y="218" width="340" height="16" class="ntop"/>
<text x="584" y="223" class="nt">Pasted into a note</text>
<text x="584" y="290">Account</text>
<g class="s2">
<path class="wire" d="M470 250 C510 250 520 290 556 290"/>
<rect x="452" y="140" width="136" height="40" rx="20" class="chip"/>
<text x="520" y="166" text-anchor="middle" class="ct">Copy, paste</text>
<text x="680" y="290" class="num leak">4471 0093 2215</text>
<text x="584" y="340" class="sm">The number was under the box</text>
<text x="584" y="364" class="sm">the whole time.</text>
</g>
<g class="s3">
<path class="wire" d="M470 250 C510 250 520 290 556 290"/>
<rect x="584" y="320" width="290" height="44" rx="22" class="lime"/>
<text x="729" y="349" text-anchor="middle">Nothing under the box</text>
</g>
<text class="cap c1" x="480" y="64" text-anchor="middle">A black box hides the number on screen</text>
<text class="cap c2" x="480" y="64" text-anchor="middle">Copy and paste brings it right back</text>
<text class="cap c3" x="480" y="64" text-anchor="middle">A real redaction deletes the words, then draws the box</text>
</svg>
<figcaption id="rd-hero-cap">A black box changes what a PDF looks like, not what it contains. Redaction only works when the text under the box is deleted first.</figcaption>
</figure>

## Why a black box isn't a redaction

A PDF page has layers. What you see is drawn on top. The text underneath is stored as real characters so you can select, search and copy it. A black rectangle from a markup tool, black highlighting or a shape drawn in Word only adds one more layer. Every character below it is still in the file.

This has caught out people who should have known better. In January 2019, lawyers for Paul Manafort filed a court document with black bars over the sensitive parts. A Guardian reporter found that copying the blacked-out text into a new document made it readable. The hidden lines about Manafort's meetings with Konstantin Kilimnik were soon in the news. Ten years earlier, in 2009, the TSA posted a redacted screening manual on a procurement website. Anyone who copied the text into Notepad or Word could read the settings for its X-ray machines and the procedures for diplomats and CIA employees.

The NSA had warned about exactly this in a 2005 guide called "Redacting with Confidence". Its advice still holds. Covering text doesn't remove it, so work on a copy and make sure the words are gone from the file, not just from view.

## Three things a box leaves behind

The text under the box is the obvious one. There are two more that catch people.

Scans often carry a second, invisible copy of the words. Scanning apps add this text layer so the page can be searched. If you paint over a name in the picture of the page, the same name can still sit in that hidden layer, perfectly searchable.

The file also keeps details about itself. The title, the author and the program that made it are stored separately from the pages. A title like "Smith settlement draft v4" can give away the very thing you blacked out. Some programs also save edits by adding them to the end of the file, so an earlier version of the page can still be inside it.

## The free ways that actually work

There are three. The right one depends on what you have.

**On a Mac, use Preview.** Open the PDF, choose Tools and then Redact. Drag across the words or draw a box over an image. The marked areas turn black. According to How-To Geek, the content is removed for good when you close the document. Until then you can still hover over a box to see what's under it or undo it. Work on a copy, which File and then Duplicate gives you. One test by The Eclectic Light Company found that Preview left behind text that ran off the edge of the page and a few letter fragments at the edge of a box, so run the checks below before you send anything.

**If the document started in Word or LibreOffice, redact it there before it becomes a PDF.** LibreOffice has a Redact command under Tools for text documents, spreadsheets and presentations. It opens a copy in LibreOffice Draw, where you mark what to hide. Its Redacted Export saves a PDF with the marked areas turned into blocks of pixels. The original stays untouched. This follows the NSA's advice to clean a copy rather than cover the original.

**Anywhere else, turn the page into a picture.** This is the oldest method and the hardest to get wrong. Black out the words in any PDF reader with a solid box, take a screenshot of the page and turn the screenshot into a new PDF. A screenshot only holds what was visible, so there's no text layer and no old file details for anyone to recover. Safe PDF's [Images to PDF](/images) does that last step in your browser. It redraws each picture, which also leaves behind camera details such as where a photo was taken. Each picture lands on its own A4 page.

The picture method has a cost. The new PDF can't be searched and its text can't be copied, which is the point but is sometimes inconvenient. Zoom in before the screenshot so the remaining text stays sharp. Use a solid black box. A blur or a see-through marker can sometimes be reversed.

If you already pay for Adobe Acrobat Pro, its Redact tool removes the text and its Sanitize option clears hidden information as well. Acrobat Reader, the free version, can't redact.

<figure class="sp-fig sp-tiers" aria-labelledby="rd-methods-cap">
<div class="tw">
<div class="t no"><p class="th">Only hides the words</p><p>Black highlighting, a drawn rectangle, a marker, a blur or a shape placed over text in Word</p></div>
<div class="t mid"><p class="th">Removes them, then check</p><p>Preview's Redact on a Mac, LibreOffice's Redacted Export, or screenshots turned into a new PDF</p></div>
<div class="t ok"><p class="th">Removes text and hidden data</p><p>Acrobat Pro's Redact followed by Sanitize, for anyone who already pays for it</p></div>
</div>
<figcaption id="rd-methods-cap">Which ways of blacking out a PDF actually delete the words. The placement is this guide's judgment, based on the tests and help pages in the sources.</figcaption>
</figure>

## Why not use an online redaction tool

Plenty of sites will redact a PDF for you. How they work is worth knowing first. iLovePDF's free redaction tool uploads your file and says uploads are deleted automatically after two hours. PDF24's online tool has its server create the finished PDF, on servers it says are in Germany. It deletes files after one hour. PDF24 also turns the redacted pages into pictures when it saves, which is the right way to do it.

Those are reasonable policies for most files. They're an odd fit for this one. A document that needs redacting is, almost by definition, the one with something in it you don't want anyone else to have. An upload hands the unredacted version to a third party before the black boxes go on. The three methods above all run on your own device.

<figure class="sp-fig sp-vs" aria-labelledby="vs-cap">
<svg viewBox="0 0 960 500" role="img" aria-label="Side by side animation. On the left, most online PDF tools: your file uploads from your laptop to their server, gets processed there, a copy stays on the server with a timer, and the result downloads back. On the right, Safe PDF: your file opens in a browser tab, a gear processes it in place, a smaller file is saved to your device, and the line to the internet is crossed out with zero bytes sent.">
<rect class="pl" x="0" y="0" width="470" height="500" rx="18"/>
<rect class="pr" x="490" y="0" width="470" height="500" rx="18"/>
<text class="h" x="24" y="40">Most online PDF tools</text>
<text class="h" x="514" y="40">Safe PDF</text>
<g class="srv"><rect x="290" y="70" width="140" height="44" rx="8"/><rect x="290" y="120" width="140" height="44" rx="8"/><rect x="290" y="170" width="140" height="44" rx="8"/></g>
<circle class="led" cx="410" cy="92" r="6"/><circle class="led" cx="410" cy="142" r="6"/><circle class="led" cx="410" cy="192" r="6"/>
<text class="s" x="360" y="234" text-anchor="middle">their server</text>
<path class="wire" d="M190 330 C190 240 260 200 290 150"/>
<g class="copy"><rect x="236" y="84" width="36" height="46" rx="4" class="doc"/><text class="s spvs-s1" x="200" y="64" text-anchor="middle">copy kept</text></g>
<rect x="40" y="330" width="200" height="120" rx="10" class="lap"/><rect x="20" y="450" width="240" height="12" rx="6" fill="#312e4b"/>
<g class="up"><rect x="92" y="352" width="46" height="60" rx="5" class="doc"/></g>
<g class="down"><rect x="96" y="360" width="38" height="48" rx="5" class="out"/></g>
<text class="s" x="140" y="436" text-anchor="middle">your laptop</text>
<text class="st st1" x="262" y="300">1 Upload</text>
<text class="st st2" x="262" y="326">2 Processed on their server</text>
<text class="st st3" x="262" y="352">3 A copy stays behind</text>
<text class="st st4" x="262" y="378">4 You download the result</text>
<rect x="514" y="70" width="360" height="250" rx="12" fill="#fff" stroke="#807fff" stroke-width="2.5"/>
<rect x="514" y="70" width="360" height="30" rx="12" fill="#807fff"/><circle cx="534" cy="85" r="5" fill="#fff"/><circle cx="550" cy="85" r="5" fill="#fff"/>
<text class="spvs-s2" x="580" y="91">safepdf.dev in your browser</text>
<g class="into"><rect x="540" y="160" width="46" height="60" rx="5" class="doc"/></g>
<g class="gear" transform="translate(0 0)"><circle cx="694" cy="190" r="30" fill="none" stroke="#312e4b" stroke-width="10" stroke-dasharray="12 8"/><circle cx="694" cy="190" r="14" fill="#312e4b"/></g>
<g class="made"><rect x="790" y="168" width="38" height="48" rx="5" class="out"/><text class="s" x="809" y="240" text-anchor="middle">smaller.pdf</text></g>
<text class="s" x="694" y="290" text-anchor="middle">pdf-lib and PDF.js, in memory</text>
<path class="wire" d="M874 190 H944"/><path class="x" d="M899 178 l16 24 M915 178 l-16 24"/><text class="s" x="909" y="160" text-anchor="middle">internet</text>
<text class="st st1" x="530" y="360">1 Open the file in the tab</text>
<text class="st st2" x="530" y="386">2 Processed on your device</text>
<text class="st st4" x="530" y="412">3 Saved straight to your device</text>
<text class="spvs-s3" x="530" y="460">0 bytes of your file sent</text>
</svg>
<figcaption id="vs-cap">The same job done two ways. An upload site has to receive your file to work, so a copy exists somewhere else for a while. Safe PDF does the work inside the tab, so there's no copy to delete.</figcaption>
</figure>

## Check before you send

Whatever you used, open the finished file fresh and try these four checks. They take a minute.

1. Search the PDF for one of the words you removed, such as a surname or the last digits of an account.
2. Select all the text on the page, copy it and paste it into a blank note. Nothing you hid should appear.
3. Look at the document details. In Preview that's Tools and then Show Inspector. In Acrobat Reader it's File and then Properties.
4. Zoom in on the edges of each box for any letters peeking out.

<figure class="sp-fig rd-chk" aria-labelledby="rd-chk-cap">
<svg viewBox="0 50 960 270" role="img" aria-label="Four checks in a row. One, search the PDF for a word you removed. Two, copy all the text and paste it into a note. Three, read the document details. Four, zoom in on the edges of every box. A final label says that if nothing comes back, the redaction worked.">
<g class="k0"><rect x="20" y="70" width="210" height="150" rx="14" class="card"/><circle cx="54" cy="104" r="18" class="dot"/><text x="54" y="110" text-anchor="middle" class="n">1</text><text x="42" y="162">Search</text><text x="42" y="192" class="sm">for a word you removed</text></g><path class="wire" d="M232 145 H254"/><g class="k1"><rect x="256" y="70" width="210" height="150" rx="14" class="card"/><circle cx="290" cy="104" r="18" class="dot"/><text x="290" y="110" text-anchor="middle" class="n">2</text><text x="278" y="162">Copy all</text><text x="278" y="192" class="sm">and paste into a note</text></g><path class="wire" d="M468 145 H490"/><g class="k2"><rect x="492" y="70" width="210" height="150" rx="14" class="card"/><circle cx="526" cy="104" r="18" class="dot"/><text x="526" y="110" text-anchor="middle" class="n">3</text><text x="514" y="162">Read</text><text x="514" y="192" class="sm">the document details</text></g><path class="wire" d="M704 145 H726"/><g class="k3"><rect x="728" y="70" width="210" height="150" rx="14" class="card"/><circle cx="762" cy="104" r="18" class="dot"/><text x="762" y="110" text-anchor="middle" class="n">4</text><text x="750" y="162">Zoom in</text><text x="750" y="192" class="sm">on every box edge</text></g>
<g class="done"><rect x="290" y="250" width="380" height="50" rx="25" class="lime"/>
<text x="480" y="283" text-anchor="middle">Nothing comes back, so it worked</text></g>
</svg>
<figcaption id="rd-chk-cap">Four checks on the finished file, opened fresh. They take about a minute and catch the mistakes in this guide.</figcaption>
</figure>

If a whole page shouldn't go out at all, don't black it out. Delete it with Safe PDF's [Organize](/organize), which copies the remaining pages into a brand new PDF. That also leaves the old title, author and creation date behind. The guide to [what a PDF gives away about you](/blog/hidden-information-in-pdfs) covers the other hidden details in more depth.

## What Safe PDF can't do yet

As of January 2027, Safe PDF has no redaction tool. It can't draw a redaction box, search a file for a word to remove or clean out a scan's hidden text layer. What it does today is the last step of the picture method and the page deletion above, both inside your browser without uploading the file. This post will be updated as Safe PDF adds tools.

If you want to confirm that any PDF site keeps your file on your device, the guide on [how to check if a PDF tool uploads your files](/blog/check-if-a-pdf-tool-uploads-your-files) shows the test. For the jobs that are now free across the board, SaaS is Dying lists [the PDF jobs worth not paying for](https://saasisdying.com/notes/the-pdf-jobs-i-stopped-paying-for).

## Common questions

### Can a blacked-out PDF be unredacted?

Yes, if the black box was only drawn on top. The text underneath can be copied, searched or revealed by removing the box. A proper redaction deletes the text, so there's nothing left to recover.

### Is Preview's redaction on a Mac safe?

For most documents, yes. It removes the text when you close the file. Test the result anyway, because one review found text that ran off the page survived.

### How do I redact a PDF for free on Windows?

Acrobat Reader can't redact. Use LibreOffice on the original document if you have it, or black out the words, take screenshots of the pages and turn them into a new PDF with a tool like Safe PDF's Images to PDF.

### Does redacting remove the PDF's metadata?

Not always. Check the document details after redacting. Rebuilding the file from screenshots or from Safe PDF's Organize tool leaves the old title and author behind.

## Sources

All read December 31, 2026.

- Columbia Journalism Review, [Manafort's redaction failure](https://www.cjr.org/analysis/manafort-mueller-redacted-document-ukraine.php), January 10, 2019. The January 2019 filing, how copying revealed the text and what it showed.
- GCN via Route Fifty, [In wake of TSA breach, a refresher on redacting PDFs](https://route-fifty.com/cybersecurity/2009/12/in-wake-of-tsa-breach-a-refresher-on-redacting-pdfs/287738), December 9, 2009. The TSA manual and what copying it revealed.
- Nextgov, [NSA issues redacting guidelines](https://nextgov.com/people/2006/01/nsa-issues-redacting-guidelines/234046), January 2006. The NSA's "Redacting with Confidence" guide of December 13, 2005 and its advice.
- How-To Geek, [How to redact a PDF in Preview on Mac](https://www.howtogeek.com/841405/how-to-redact-a-pdf-in-preview-on-mac/), October 23, 2022. Preview's Redact steps and when the content is removed.
- The Eclectic Light Company, [How effective and safe is Preview's redaction tool?](https://eclecticlight.co/2020/12/11/how-effective-and-safe-is-previews-redaction-tool/), December 11, 2020. Preview's redaction arriving with Big Sur and the text it left behind.
- LibreOffice Help, [Redaction](https://help.libreoffice.org/latest/en-GB/text/shared/guide/redaction.html). The Redact command and Redacted Export.
- Adobe, [Redact sensitive content in PDFs in Acrobat Pro](https://helpx.adobe.com/ie/acrobat/desktop/protect-documents/redact-pdfs/redact.html) and [PDF redaction](https://www.adobe.com/products/acrobat/pdf-redaction.html). Redaction and Sanitize as Acrobat Pro features.
- iLovePDF, [How to redact a PDF](https://www.ilovepdf.com/blog/how-to-redact-pdf), June 7, 2024. The free tool and the two-hour deletion.
- PDF24, [Redact PDF](https://tools.pdf24.org/en/redact-pdf). Server processing in Germany, one-hour deletion and pages saved as pictures.
- Safe PDF, [source code on GitHub](https://github.com/utkarsh301093/safepdf). What Images to PDF and Organize do with a file.

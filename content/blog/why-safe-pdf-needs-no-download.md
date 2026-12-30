---
title: Why Safe PDF needs no download or install
description: Safe PDF runs in your browser tab. How plain files, pdf-lib, PDF.js and a service worker do the work with no install, no upload and no Wi-Fi after one visit.
topic: Is it safe
tool: compress
published: 2026-12-30
updated: 2026-12-30
related: check-if-a-pdf-tool-uploads-your-files, is-it-safe-to-upload-pdfs-online, is-smallpdf-safe-for-sensitive-documents
image: /covers/why-safe-pdf-needs-no-download.png
imageAlt: Why Safe PDF needs no download or install. A browser tab holds a PDF, the tools and a crossed-out line to the internet.
---

You don't need to install an app to compress, merge or split a PDF in private. The browser you already have can do the whole job and it can do it with the Wi-Fi off. Safe PDF is built on that idea. It's this site's own tool, so read this as an explanation of how it works rather than a neutral review and check the parts that matter to you against the code, which is public.

<figure class="sp-fig nd-hero" aria-labelledby="nd-hero-cap">
<svg viewBox="0 0 960 540" role="img" aria-label="Animation in three scenes. First, the Safe PDF site sends its pages and two libraries, pdf-lib and PDF.js, down into a browser tab on a laptop. Second, a label in the tab says the tools are saved in the browser and the Wi-Fi symbol is crossed out. Third, a passport PDF is processed by a turning gear inside the tab, a smaller PDF comes out and a label says zero bytes of the file were sent.">
<rect x="80" y="140" width="470" height="300" rx="14" class="lap"/>
<rect x="40" y="440" width="550" height="16" rx="8" fill="#312e4b"/>
<rect x="104" y="162" width="422" height="256" rx="10" class="tab"/>
<rect x="104" y="162" width="422" height="32" rx="10" class="bar"/>
<circle cx="124" cy="178" r="5" fill="#fff"/><circle cx="141" cy="178" r="5" fill="#fff"/>
<text x="164" y="184" class="bt">safepdf.dev</text>
<rect x="680" y="110" width="240" height="96" rx="18" class="srv"/>
<text x="800" y="150" text-anchor="middle">safepdf.dev</text>
<text x="800" y="178" text-anchor="middle" class="sm">plain files, no file server</text>
<g class="wireg"><path class="wire" d="M680 170 C620 170 590 196 528 222"/></g>
<g class="ch0"><rect x="128" y="212" width="112" height="36" rx="18" class="chip"/><text x="184" y="236" text-anchor="middle" class="ct">pages</text></g><g class="ch1"><rect x="256" y="212" width="112" height="36" rx="18" class="chip"/><text x="312" y="236" text-anchor="middle" class="ct">pdf-lib</text></g><g class="ch2"><rect x="384" y="212" width="112" height="36" rx="18" class="chip"/><text x="440" y="236" text-anchor="middle" class="ct">PDF.js</text></g>
<g class="s2">
<rect x="128" y="264" width="368" height="40" rx="20" class="lime"/>
<text x="312" y="290" text-anchor="middle">Saved in your browser</text>
<g transform="translate(800 330)"><path class="wifi" d="M-54 -20 a78 78 0 0 1 108 0"/><path class="wifi" d="M-34 2 a48 48 0 0 1 68 0"/><circle cx="0" cy="26" r="8" fill="#1f1f33"/>
<path class="x" d="M-46 -40 L46 40 M46 -40 L-46 40"/></g>
<text x="800" y="406" text-anchor="middle" class="sm">Wi-Fi off</text>
</g>
<g class="s3">
<g class="into"><rect x="140" y="326" width="48" height="62" rx="5" class="doc"/><text x="164" y="404" text-anchor="middle" class="sm">passport.pdf</text></g>
<g class="gear"><circle cx="318" cy="357" r="28" fill="none" stroke="#312e4b" stroke-width="10" stroke-dasharray="12 8"/><circle cx="318" cy="357" r="12" fill="#312e4b"/></g>
<g class="made"><rect x="430" y="330" width="40" height="52" rx="5" class="out"/><text x="450" y="404" text-anchor="middle" class="sm">smaller.pdf</text></g>
<rect x="630" y="458" width="300" height="50" rx="25" class="lime"/>
<text x="780" y="490" text-anchor="middle">0 bytes of your file sent</text>
</g>
<text class="cap c1" x="480" y="64" text-anchor="middle">Open safepdf.dev once and the tools load in the tab</text>
<text class="cap c2" x="480" y="64" text-anchor="middle">Your browser keeps a copy, so the Wi-Fi can go off</text>
<text class="cap c3" x="480" y="64" text-anchor="middle">The work happens on your device and the file stays put</text>
</svg>
<figcaption id="nd-hero-cap">Safe PDF needs one visit to load its tools into the browser. After that the tab does the work offline, and your PDF never has to leave it.</figcaption>
</figure>

## Why a download used to be the private choice

For years the honest advice was simple. If a file was sensitive, use a desktop app, because a website needed a server to do the work. Most online PDF tools still work that way. Your file travels to their computers, gets processed there and comes back.

The big upload sites know some people don't like that, so they sell a way around it. iLovePDF, for example, offers a desktop app for Windows and Mac that it says can "process heavy PDF tasks offline", with a paid plan on top. That's a fair product. It also means installing a program that runs with far more access to your computer than a web page ever gets.

A web page is the opposite. It can't look through your folders. It only sees the files you pick or drop onto it and it loses them when you close the tab.

## What loads when you open safepdf.dev

Safe PDF is a set of plain files. There are pages, a style sheet, a few scripts and two open source libraries. Cloudflare serves those files the way it serves any website and that's the only thing it serves. There's no program on the other end waiting for a PDF, because the site doesn't have one.

<figure class="sp-fig nd-stack" aria-labelledby="nd-stack-cap">
<svg viewBox="0 0 960 470" role="img" aria-label="Diagram of what runs where. On the left, safepdf.dev sends five things once: HTML pages, a style sheet, scripts, pdf-lib and PDF.js. In the middle, your browser tab holds your PDF in memory, pdf-lib edits the pages, PDF.js draws them and a saved copy of the site lets it work offline. On the right, the finished PDF is saved to your device. A strip along the bottom says your PDF, its file name and its pages are never sent anywhere.">
<rect x="10" y="20" width="240" height="370" rx="16" class="col"/>
<text x="130" y="54" text-anchor="middle" class="h">From safepdf.dev</text>
<text x="130" y="76" text-anchor="middle" class="sm">sent once, then saved</text>
<rect x="30" y="92" width="200" height="40" rx="9" class="lc"/><text x="130" y="118" text-anchor="middle">HTML pages</text><rect x="30" y="144" width="200" height="40" rx="9" class="lc"/><text x="130" y="170" text-anchor="middle">Style sheet</text><rect x="30" y="196" width="200" height="40" rx="9" class="lc"/><text x="130" y="222" text-anchor="middle">Scripts</text><rect x="30" y="248" width="200" height="40" rx="9" class="lc"/><text x="130" y="274" text-anchor="middle">pdf-lib</text><rect x="30" y="300" width="200" height="40" rx="9" class="lc"/><text x="130" y="326" text-anchor="middle">PDF.js</text>
<text x="130" y="370" text-anchor="middle" class="sm">the same files for everyone</text>
<path class="wire" d="M256 205 H330"/><path class="ar" d="M328 195 l16 10 -16 10z"/>
<rect x="332" y="20" width="296" height="370" rx="16" class="tabc"/>
<text x="480" y="54" text-anchor="middle" class="h">Your browser tab</text>
<text x="480" y="76" text-anchor="middle" class="sm">where all the work happens</text>
<rect x="352" y="92" width="256" height="46" rx="10" class="mc"/><text x="480" y="121" text-anchor="middle">Your PDF, held in memory</text><rect x="352" y="152" width="256" height="46" rx="10" class="mc"/><text x="480" y="181" text-anchor="middle">pdf-lib edits the pages</text><rect x="352" y="212" width="256" height="46" rx="10" class="mc"/><text x="480" y="241" text-anchor="middle">PDF.js draws the pages</text><rect x="352" y="272" width="256" height="46" rx="10" class="mc"/><text x="480" y="301" text-anchor="middle">A saved copy for offline</text>
<path class="wire wire2" d="M634 205 H700"/><path class="ar ar2" d="M698 195 l16 10 -16 10z"/>
<rect x="710" y="20" width="240" height="370" rx="16" class="col"/>
<text x="830" y="54" text-anchor="middle" class="h">Your device</text>
<text x="830" y="76" text-anchor="middle" class="sm">files go in and come out</text>
<rect x="796" y="140" width="68" height="88" rx="8" fill="#807fff" stroke="#312e4b" stroke-width="2.5"/>
<text x="830" y="256" text-anchor="middle">finished.pdf</text>
<text x="830" y="280" text-anchor="middle" class="sm">saved to Downloads</text>
<rect x="10" y="408" width="940" height="50" rx="14" class="never"/>
<text x="480" y="440" text-anchor="middle">Your PDF, its file name and its pages are never sent anywhere</text>
</svg>
<figcaption id="nd-stack-cap">Everything Safe PDF needs comes down once from safepdf.dev and is the same for every visitor. Your PDF only moves between your device and the tab.</figcaption>
</figure>

The first library is pdf-lib, which describes itself as a way to "create and modify PDF documents in any JavaScript environment". It's MIT licensed. Safe PDF uses it to join files, take pages out, reorder and rotate them and write the finished file.

The second is PDF.js, the PDF reader Mozilla maintains. It has been built into Firefox since version 19 and it's licensed under Apache 2.0. Safe PDF uses it to draw pages, which is how you see thumbnails before you split or reorder a file. Compress uses it too. At the medium level it redraws each page at 100 dots per inch and at the high level at 72, then keeps whichever version of the file comes out smaller.

## Your file stays in the tab's memory

When you add a PDF, the browser hands the page a copy of that one file. Mozilla's developer docs describe exactly this. A page can ask you to select local files and then read them, either through a file picker or by drag and drop. Nothing else on your computer is visible to it.

From there every step happens in memory. The libraries read the bytes, change them and produce new ones. When you press download, the page wraps the result as a file inside the tab and your browser saves it like any other download. At no point does the PDF need to go anywhere, which is the whole difference from an upload site.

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

## Offline after one visit

The part that surprises people is that Safe PDF keeps working with the Wi-Fi off. That comes from a service worker, a small script the browser runs alongside the site. Mozilla's docs say service workers are meant "to enable the creation of effective offline experiences".

On your first visit, Safe PDF's service worker saves every file the tools need into your browser's storage. When that's done, the label at the top of the page changes to say it works even with Wi-Fi off. From then on the browser loads the site from that saved copy, so you can switch off the connection and keep working.

<figure class="sp-fig nd-off" aria-labelledby="nd-off-cap">
<svg viewBox="0 0 960 330" role="img" aria-label="Three steps to working offline. Step one, on the first visit every tool file is saved in the browser. Step two, the label on the page changes to say it works even with Wi-Fi off. Step three, with the Wi-Fi off the tools load from the saved copy and still work. A note says updates wait until every Safe PDF tab is closed.">
<text x="40" y="48" class="h">How Safe PDF works offline</text>
<rect x="40" y="72" width="880" height="12" rx="6" class="trk"/>
<rect x="40" y="72" width="880" height="12" rx="6" class="fill"/>
<g class="st0"><rect x="40" y="110" width="280" height="150" rx="16" class="card"/><circle cx="80" cy="150" r="20" class="num"/><text x="80" y="157" text-anchor="middle" class="nt">1</text><text x="112" y="157" class="h">First visit</text><text x="64" y="206" class="sm">every tool file is saved</text><text x="64" y="230" class="sm">in the browser</text></g><g class="st1"><rect x="340" y="110" width="280" height="150" rx="16" class="card"/><circle cx="380" cy="150" r="20" class="num"/><text x="380" y="157" text-anchor="middle" class="nt">2</text><text x="412" y="157" class="h">The label changes</text><text x="364" y="206" class="sm">it now says it works</text><text x="364" y="230" class="sm">even with Wi-Fi off</text></g><g class="st2"><rect x="640" y="110" width="280" height="150" rx="16" class="card"/><circle cx="680" cy="150" r="20" class="num"/><text x="680" y="157" text-anchor="middle" class="nt">3</text><text x="712" y="157" class="h">Wi-Fi off</text><text x="664" y="206" class="sm">tools load from the</text><text x="664" y="230" class="sm">saved copy and still work</text></g>
<text x="40" y="306" class="sm">An update is saved in the background and takes over once every Safe PDF tab is closed.</text>
</svg>
<figcaption id="nd-off-cap">One visit is all it takes. The browser keeps the saved copy until a newer version replaces it.</figcaption>
</figure>

Updates are handled carefully. A new version is saved in the background and only takes over once every Safe PDF tab is closed, so an open page never mixes files from two versions.

## Rules the browser enforces

Saying files stay put is easy. Safe PDF also asks the browser to hold it to that. Every page is sent with a Content Security Policy, a list of places the page is allowed to contact. Its connect-src rule covers the ways a script can send data, including fetch, XMLHttpRequest, WebSocket and sendBeacon. Safe PDF's list names the site itself and Google Analytics and the browser blocks the rest.

Google Analytics is there to count visits. It sees which pages are opened and where visitors come from. Its file download tracking is switched off, so the names of your files aren't sent and the analytics script never touches the PDF.

The project's automated tests add one more check. Every test fails if a tool contacts another site while it works on a file. If a future change ever started sending data somewhere, the tests would stop it before it went live.

## What a browser tab can't do yet

As of December 2026, Safe PDF can't edit text, add signatures, fill in forms or open password-protected files. Compress stops at 100 MB, because your own device is doing the work and a phone has far less memory than a server. It has only been tested in Chrome's engine so far, so Safari and Firefox may show rough edges. This post will be updated as Safe PDF adds tools.

Some jobs still belong in a desktop app. Scans that need text recognition, files in the hundreds of megabytes and a computer that has never been online to load the site are all good reasons to install something. For the everyday jobs, like getting a PDF under an upload limit, joining two payslips or pulling one page out of a contract, a tab is enough.

## Check it yourself

You don't have to take any of this on trust. Load the [compress tool](/compress), wait for the label that says it works with Wi-Fi off, then disconnect and run it on a test file. The guide on [how to check if a PDF tool uploads your files](/blog/check-if-a-pdf-tool-uploads-your-files) walks through the network tab version of the same test, which works on any site. If you're weighing the bigger question, [is it safe to upload PDFs online](/blog/is-it-safe-to-upload-pdfs-online) covers what happens to an uploaded file.

The easy half of PDF work is also why paid PDF software is losing ground, which SaaS is Dying covers in [the PDF jobs worth not paying for](https://saasisdying.com/notes/the-pdf-jobs-i-stopped-paying-for).

## Common questions

### Do I need to download anything to use Safe PDF?

No. You open safepdf.dev in a browser and the tools run there. Your edited PDF is the only thing you download.

### Does Safe PDF work offline?

Yes, after one visit. The browser saves the site the first time you open it and the tools then work with the Wi-Fi off.

### Does Safe PDF see my files?

No. There's no server that receives them. Google Analytics counts page visits but never receives your files or their names.

### Is Safe PDF open source?

Yes. The code is on [GitHub](https://github.com/utkarsh301093/safepdf) under the MIT license, including the tests that fail if a tool contacts another site.

## Sources

All read December 30, 2026.

- MDN Web Docs, [Service Worker API](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API), last modified August 15, 2026. What service workers are for and how they cache a site for offline use.
- MDN Web Docs, [Using files from web applications](https://developer.mozilla.org/en-US/docs/Web/API/File_API/Using_files_from_web_applications), last modified October 7, 2026. How a page reads only the files a person selects or drops.
- MDN Web Docs, [CSP connect-src](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/connect-src), last modified July 3, 2026. Which ways of sending data the rule covers.
- pdf-lib, [project site](https://pdf-lib.js.org/) and [GitHub](https://github.com/Hopding/pdf-lib). What it does, where it runs and its MIT license.
- Mozilla, [PDF.js](https://mozilla.github.io/pdf.js/) and [GitHub](https://github.com/mozilla/pdf.js). What it does, its Apache 2.0 license and Firefox 19.
- iLovePDF, [iLovePDF Desktop](https://www.ilovepdf.com/desktop). The offline desktop app and its paid plan.
- Safe PDF, [source code on GitHub](https://github.com/utkarsh301093/safepdf). The service worker, security policy, analytics settings, compression levels and the tests.

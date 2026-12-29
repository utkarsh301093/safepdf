---
title: Is Smallpdf safe for sensitive documents?
description: Smallpdf's own pages disagree on how long it keeps your file, and its AI tools send documents to OpenAI. When it's fine to use and when to keep a PDF local.
topic: Is it safe
tool: compress
published: 2026-12-29
updated: 2026-12-29
related: is-ilovepdf-safe-for-sensitive-documents, is-it-safe-to-upload-pdfs-online, check-if-a-pdf-tool-uploads-your-files
image: /covers/is-smallpdf-safe-for-sensitive-documents.png
imageAlt: Is Smallpdf safe for sensitive documents? A PDF next to four different keep times from Smallpdf's own pages.
---

Smallpdf is a legitimate Swiss company and for everyday files it's fine. For a passport scan, a medical record or a client contract, I'd keep the file on your device. Smallpdf's own pages don't agree on how long files stay on its servers and its AI tools pass your document to a second company without saying what that company keeps.

<figure class="sp-fig sp-hero" aria-labelledby="sp-hero-cap">
<svg viewBox="0 0 960 540" role="img" aria-label="Animation: a passport PDF travels from a laptop to Smallpdf's servers in Ireland. Labels pop up showing the different times Smallpdf's own pages give for keeping files: 1 hour, 2 hours, 14 days and until you delete. A dashed arrow then shows the file going on to OpenAI when an AI tool is used. In the second scene, the file stays inside a browser tab on the laptop with zero uploads.">
<rect x="60" y="300" width="260" height="160" rx="12" class="lap"/><rect x="30" y="460" width="320" height="14" rx="7" fill="#312e4b"/>
<g class="sceneA">
<rect x="560" y="80" width="300" height="140" rx="20" class="srv"/>
<text x="770" y="140" text-anchor="middle">Smallpdf servers</text><text class="sphero-s1" x="770" y="168" text-anchor="middle">Ireland · TLS in transit</text>
<path class="arr" d="M250 320 C380 200 460 160 555 150"/>
<g class="b0"><rect x="585.0" y="250" width="110" height="36" rx="18" class="badge"/><text x="640" y="274" text-anchor="middle" class="bt">1 hour</text></g><g class="b1"><rect x="725.0" y="250" width="110" height="36" rx="18" class="badge"/><text x="780" y="274" text-anchor="middle" class="bt">2 hours</text></g><g class="b2"><rect x="585.0" y="300" width="110" height="36" rx="18" class="badge"/><text x="640" y="324" text-anchor="middle" class="bt">14 days</text></g><g class="b3"><rect x="715.0" y="300" width="170" height="36" rx="18" class="badge"/><text x="800" y="324" text-anchor="middle" class="bt">until you delete</text></g>
<g class="aig"><path class="arr arr2" d="M860 160 C920 200 920 360 860 410"/>
<rect x="600" y="380" width="260" height="90" rx="16" class="ai"/><text x="730" y="418" text-anchor="middle">OpenAI · AI tools</text><text class="sphero-s2" x="730" y="446" text-anchor="middle">kept for how long? not stated</text></g>
<g class="fly"><rect x="150" y="330" width="70" height="90" rx="6" class="doc"/><text class="sphero-s3" x="185" y="380" text-anchor="middle">passport</text><text class="sphero-s3" x="185" y="398" text-anchor="middle">.pdf</text></g>
</g>
<g class="sceneB">
<rect x="80" y="318" width="220" height="126" rx="8" fill="#fff" stroke="#807fff" stroke-width="2.5"/>
<rect x="80" y="318" width="220" height="24" rx="8" fill="#807fff"/><circle cx="96" cy="330" r="4" class="w"/><circle cx="110" cy="330" r="4" class="w"/>
<rect x="150" y="355" width="70" height="80" rx="6" class="doc"/><text class="sphero-s3" x="185" y="400" text-anchor="middle">passport</text>
<g transform="translate(240 360)"><rect width="36" height="30" y="14" rx="5" fill="#312e4b"/><path d="M7 14 v-6 a11 11 0 0 1 22 0 v6" fill="none" stroke="#312e4b" stroke-width="4"/></g>
<rect x="420" y="330" width="420" height="100" rx="18" class="lime"/>
<text class="sphero-s4" x="630" y="372" text-anchor="middle">0 uploads</text>
<text class="sphero-s5" x="630" y="402" text-anchor="middle">open the Network tab and watch</text>
</g>
<text class="cap c1" x="480" y="60" text-anchor="middle">Upload a PDF and it sits on someone else's server</text>
<text class="cap c2" x="480" y="60" text-anchor="middle">For how long? Smallpdf's own pages disagree</text>
<text class="cap c3" x="480" y="60" text-anchor="middle">Or keep it on your device, where you can check</text>
</svg>
<figcaption id="sp-hero-cap">An uploaded file lives on a server for as long as the company's rule says, and Smallpdf's pages give four different answers. A file processed in your browser never leaves, and you can confirm that yourself.</figcaption>
</figure>

I built Safe PDF, a free tool that does some of the same jobs without uploading, so read what follows knowing that. I've tried to give Smallpdf credit where it's due. Everything below comes from Smallpdf's own pages unless I say otherwise and every page is listed at the end.

## What Smallpdf says

| Topic                   | What Smallpdf says                                                          |
| ----------------------- | --------------------------------------------------------------------------- |
| Encryption in transit   | 256-bit TLS                                                                 |
| Encryption at rest      | Not described                                                               |
| Deletion for most tools | After one hour                                                              |
| Staff access            | "Our employees cannot access your documents"                                |
| Certification           | ISO 27001, plus GDPR, CCPA and Swiss data protection law                    |
| Servers                 | Ireland, run by a Swiss company                                             |
| AI tools                | Chat with PDF, PDF Summarizer and Translate PDF run on OpenAI's GPT-4o mini |
| Sub-processors          | Not named. A list is available on request                                   |

That's a solid base. TLS, an ISO certification and European servers put Smallpdf well ahead of the anonymous converter sites that show up beside it in search results.

## A deletion promise is a policy, not a guarantee

Here's my main problem with every upload-first PDF site, Smallpdf included. "Deleted after one hour" is a rule the company follows. You can't check it. You can't see the server, the backups or the logs. ISO 27001 certifies that a company runs a proper security process, which matters, but it isn't an audit of what happened to your file.

A tool that runs in your browser is different in kind. You can open the Network tab and watch your file not leave. For most documents the difference doesn't matter. For the few that would hurt you if they leaked, I think it's the only standard worth using.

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

## Smallpdf's pages give different answers

When I read Smallpdf's help pages side by side, they didn't line up. The July 2026 safety page says files are deleted after one hour. The page on signing says files are kept for up to two hours if you aren't signed in.

Signed documents are worse. The page on turning off storage, which shows a 2021 date, says eSign files are kept for 14 days. The signing page says they're kept until you delete them. Shared files stay until you delete them too.

<figure class="sp-fig sp-ret" aria-labelledby="ret-cap">
<p class="sp-fh">How long Smallpdf keeps your file, by its own pages</p>
<ul><li><span class="l">Most tools, not signed in<small>July 2026 page</small></span><span class="t"><i class=" spret-s1"></i><em>1 hour</em></span></li><li><span class="l">Not signed in<small>signing page</small></span><span class="t"><i class=" spret-s2"></i><em>2 hours</em></span></li><li><span class="l">eSign documents<small>2021-dated page</small></span><span class="t"><i class=" spret-s3"></i><em>14 days</em></span></li><li><span class="l">eSign documents<small>signing page</small></span><span class="t"><i class="inf spret-s4"></i><em>until you delete</em></span></li><li><span class="l">Account storage on<small>storage page</small></span><span class="t"><i class="inf spret-s4"></i><em>until you delete</em></span></li><li><span class="l">Shared files<small>signing page</small></span><span class="t"><i class="inf spret-s4"></i><em>until you delete</em></span></li></ul>
<figcaption id="ret-cap">Six cases from three Smallpdf help pages, read Dec 28 to 29, 2026. Bars use a log scale. Striped bars have no end date. When the answers differ, plan for the longest.</figcaption>
</figure>

The newest page is probably the current rule and older help articles drift out of date at every company. Still, when a company's own pages disagree about your data, I'd plan for the longest answer, not the shortest.

## The AI tools send your file to OpenAI

This is the part I'd want to know before clicking. Smallpdf says its Chat with PDF, Summarizer and Translate tools run on OpenAI's GPT-4o mini. Its pages don't say whether the text of your document goes to OpenAI, how long OpenAI keeps it or whether it can be used for training. Its data processing agreement doesn't name any sub-processors and only offers the list on request.

<figure class="sp-fig sp-path" aria-labelledby="path-cap">
<svg viewBox="0 0 960 330" role="img" aria-label="Diagram of who handles your file. With Smallpdf, your file goes to Smallpdf's servers in Ireland over TLS. If you use Chat with PDF, the summarizer or translate, it also goes to OpenAI's GPT-4o mini, and how long OpenAI keeps it is not stated. Smallpdf names no sub-processors and offers the list on request. With Safe PDF, the file stays in your browser tab.">
<text class="sppath-s1" x="20" y="30">With Smallpdf</text>
<rect class="n" x="20" y="50" width="170" height="70" rx="12"/><text x="105" y="92" text-anchor="middle">You</text>
<path class="a" d="M190 85 H300"/><text class="s" x="245" y="75" text-anchor="middle">TLS</text>
<rect class="n" x="300" y="50" width="300" height="70" rx="12"/><text x="450" y="80" text-anchor="middle">Smallpdf, Ireland</text><text class="s" x="450" y="102" text-anchor="middle">ISO 27001 · sub-processors on request</text>
<path class="a a2" d="M600 85 H670"/><text class="s" x="635" y="40" text-anchor="middle">AI tools only</text>
<rect class="o" x="670" y="50" width="270" height="70" rx="12"/><text x="805" y="80" text-anchor="middle">OpenAI GPT-4o mini</text><text class="s" x="805" y="102" text-anchor="middle">retention and training not stated</text>
<text class="sppath-s1" x="20" y="200">With Safe PDF</text>
<rect class="g" x="20" y="220" width="520" height="80" rx="12"/><text x="40" y="255">You → your browser tab → done</text><text class="s" x="40" y="280">no server receives the file · works offline after one visit</text>
</svg>
<figcaption id="path-cap">Smallpdf's AI tools run on OpenAI's GPT-4o mini, per Smallpdf's own blog. Neither that post nor the Chat with PDF page says what OpenAI keeps.</figcaption>
</figure>

Using an AI model behind a feature is normal and OpenAI's business terms may well cover this. But the burden should be on the tool to say so on the page where you upload. Until it does, I wouldn't put anything sensitive through an AI PDF feature on any site, Smallpdf or otherwise.

## Your account is the retention

The one-hour rule is for people who aren't signed in. With an account, a setting called "Always store files after processing" keeps files "for as long as you need them". You can turn it off under Account, then Preferences. Smallpdf's page doesn't say whether it starts on or off, so check yours.

For a one-off job, I wouldn't sign in at all.

## The bigger risk is the site next to Smallpdf

Smallpdf isn't the threat most people should worry about. In March 2025 the FBI's Denver office warned about fake free file converters that hand back malware instead of a converted file, including information stealers that go after banking logins and passwords.

Those sites look like any other converter in search results. The habit of uploading a document to whichever PDF site comes up first is the real problem and it's the habit I built Safe PDF to replace.

## So when is Smallpdf fine?

Use it for brochures, school handouts, public forms and anything you'd happily email to a stranger. If you do, skip signing in, skip the AI tools for anything private and download your file straight away.

Keep IDs, bank statements, payslips, medical records and client or employer documents on your device. If rules like HIPAA apply to your work, ask Smallpdf for its sub-processor list and a formal agreement before you upload anything.

<figure class="sp-fig sp-tiers" aria-labelledby="tiers-cap">
<div class="tw">
<div class="t ok"><p class="th">Fine to upload</p><p>Brochures, school handouts, public forms, anything you'd email to a stranger</p></div>
<div class="t mid"><p class="th">If you do upload</p><p>Skip signing in, skip the AI tools and download your file straight away</p></div>
<div class="t no"><p class="th">Keep on your device</p><p>Passports and IDs, bank statements, payslips, medical records, client or employer documents</p></div>
</div>
<figcaption id="tiers-cap">A quick way to decide before you drag a file into any online PDF tool.</figcaption>
</figure>

## Ways to keep the file on your device

Preview on a Mac merges, splits and reorders pages without uploading. Safe PDF compresses, merges, splits, organizes and turns images into a PDF in your browser and it works offline after one visit. You can [check that it doesn't upload in about a minute](/blog/check-if-a-pdf-tool-uploads-your-files). As of today it can't edit text, sign or open password-protected files so for those you'll still need a desktop app. I'll update this as Safe PDF adds tools.

## Common questions

### Is Smallpdf legit?

Yes. It's an established Swiss company with ISO 27001 certification, by its own account.

### Does Smallpdf keep my files?

For most tools it says one hour, though one of its pages says two. Signed documents, shared files and files in a signed-in account can stay until you delete them.

### Does Smallpdf use AI on my documents?

Only if you use its AI tools. Those run on OpenAI's GPT-4o mini and Smallpdf doesn't say what OpenAI keeps.

### Is Smallpdf safe for bank statements?

It encrypts files in transit and says staff can't open them. Whether that's enough is your call. A tool that never uploads the file removes the question.

## Sources

All read Dec 28 to 29, 2026.

- Smallpdf, [Is Smallpdf safe?](https://smallpdf.com/blog/is-smallpdf-safe), modified July 14, 2026. Encryption, one-hour deletion, staff access, certification and servers.
- Smallpdf, [How long does Smallpdf store my PDF after signing?](https://smallpdf.com/blog/how-long-does-smallpdf-store-my-pdf-after-signing), undated. The two-hour rule, plus signed and shared files kept until deleted.
- Smallpdf, [How to turn off document storage](https://smallpdf.com/blog/how-to-turn-off-document-storage-with-smallpdf), shows a 2021 date. The 14-day eSign rule and the storage setting.
- Smallpdf, [Smallpdf and GPT-4o mini](https://smallpdf.com/blog/smallpdf-gpt-4o-mini-game-changing-combination), undated. The model behind its AI tools.
- Smallpdf, [Chat with PDF](https://smallpdf.com/chat-pdf). What the AI tool page says about privacy.
- Smallpdf, [Data processing agreement](https://compress.smallpdf.com/dpa), section 7.1. Sub-processors on request.
- Malwarebytes, [Warning over free online file converters](https://www.malwarebytes.com/blog/news/2025/03/warning-over-free-online-file-converters-that-actually-install-malware), March 17, 2025. The FBI Denver warning.

---
title: Can you compress, merge or split a signed PDF?
description: Compressing, merging or splitting a PDF breaks its digital signature, whichever tool you use. Why that happens and what to do instead.
topic: Signatures and forms
tool: merge
published: 2026-12-22
updated: 2026-12-22
related: combine-pdfs-without-adobe, why-is-my-pdf-so-large, hidden-information-in-pdfs
---

You can, but a digital signature won't survive it. That's true for every tool, including Safe PDF. The signature is there to prove that the file hasn't changed, and compressing, merging or splitting changes the file.

If the signature is only a picture of someone's handwriting, nothing breaks. So the first thing to find out is which kind you have.

## Which kind of signature is it?

Open the PDF in Adobe Acrobat Reader, which is free. A digital signature shows up as a bar at the top or in a signatures panel, with a message about whether it's valid. If there's no bar and no panel, you most likely have a picture or a drawing of a signature.

| Kind                                 | After compressing, merging or splitting |
| ------------------------------------ | --------------------------------------- |
| Drawn, typed or scanned signature    | Looks the same                          |
| Digital signature with a certificate | No longer valid, or gone                |

In India this second kind is often called a DSC. Signing services such as DocuSign may add a digital signature to the finished PDF as well, so check before you assume it's only a picture.

## Why it breaks

When someone signs digitally, the software makes a fingerprint of the exact bytes in the file and locks it with their certificate. Anyone who opens the file later can make the fingerprint again and compare. If even one byte is different, they won't match.

PDFs do allow some things to be added after signing, such as another person's signature. The new part goes on the end and the signed part stays as it was. Compressing rewrites the whole file, and merging or splitting creates a new one, so there's no original left to compare with.

A tool that says it keeps the signature may be keeping the way it looks. The name and date can still be on the page while the proof behind them is gone.

## What to do instead

**Merge first, then sign.** If the document isn't signed yet, put it together, compress it and sign it as the last step. It's the only way to have one file with a valid signature on all of it.

**Send the signed file separately.** Attach it to the email next to the others, exactly as you received it. You can also put them all in a ZIP file, which stores the PDF without changing it.

**Attach it inside another PDF.** Some PDF editors, including Acrobat, can attach one PDF to another as a file, the way you'd attach something to an email. The signed copy stays whole. The person receiving it needs to know it's there, so tell them.

**Ask for a smaller original.** If the signed file is too big for a form, ask the sender to compress it and sign again.

**Send a copy and keep the original.** Sometimes the other side only wants to read the document. A merged or compressed copy may be fine then, as long as you say it's a copy. Ask them first if it's a legal or official matter.

## If you've already changed it

Nothing has happened to the original unless you saved over it. Go back to the email or service it came from and download it again. The changed copy can't be repaired. It would have to be signed again.

## What Safe PDF does

All of its tools break digital signatures, and they'll do it to a file that has one. If the signature matters, don't run the signed file through [Merge](/merge), [Compress](/compress) or [Split](/split). They're useful before you sign.

## Common questions

### Can I rotate a page or add a note without breaking it?

It depends on what the signer allowed. Some signed PDFs permit comments or filling in fields, and others permit nothing. Rotating pages normally counts as a change.

### Does renaming the file break the signature?

No. The name isn't part of what was signed. Emailing, copying and zipping are fine too.

### Does printing to PDF keep the signature?

It keeps the picture of it. You get a new file with no digital signature inside.

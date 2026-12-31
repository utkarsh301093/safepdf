# Content plan

The blog's one subject is **handling PDFs without giving them away**. Every post belongs to one of six topics, and every topic leads to a tool or to the reason the site exists. A post that fits none of them doesn't belong here, however popular the search.

```mermaid
mindmap
  root((Handling PDFs privately))
    1 Is it safe
      Upload PDFs online ★
      iLovePDF for sensitive files ★
      Check if a tool uploads ★
      Smallpdf for sensitive files ★
      No download needed ★
      PDFs and AI chatbots
    2 Hidden information
      What a PDF gives away ★
      Redact a PDF properly ★
      Photo location in a PDF
      What a PDF password protects
    3 Smaller PDFs
      Why a PDF is so large ★
      Too large to email
      Fit a 1 MB or 2 MB form limit
      Compress on a Mac
      Compress without losing quality
    4 Pages and files
      Combine without Adobe ★
      Extract pages
      Delete pages on any device
      Split a scan into documents
    5 Signatures and forms
      Editing a signed PDF ★
      Merge a signed contract
      Flatten a form
    6 Photos and scans
      iPhone photos to PDF
      Scan with a phone
      HEIC to PDF
      Send a passport copy
```

★ Written.

## Where this comes from

- **Demand** comes from Google's autocomplete for the US, collected on 22 December 2026. It shows what people type, not how often. Replace it with Search Console data once there are a few weeks of it.
- **Priority** weighs how close the search is to what Safe PDF does against how hard it is to rank. A new site won't rank for "compress pdf" soon. It can for questions the big sites have a reason not to answer, such as whether uploading to them is wise.

## Topics

Each topic has one main page. The other posts in the topic link to it, and it links back.

### 1. Is it safe

Main page: `/blog/is-it-safe-to-upload-pdfs-online`. This is the topic to own, because the answer is why the site exists.

| Post                                          | Searches it answers                                                | Links to        | Status |
| --------------------------------------------- | ------------------------------------------------------------------ | --------------- | ------ |
| Is it safe to upload PDFs online              | is it safe to upload pdf online                                    | All tools       | Done   |
| Is iLovePDF safe for sensitive documents      | is ilovepdf safe for sensitive documents, …confidential documents  | Compress        | Done   |
| How to check if a PDF tool uploads your files | compress pdf without uploading online, split pdf without uploading | Compress        | Done   |
| Is Smallpdf safe for sensitive documents      | is smallpdf safe, is smallpdf safe for sensitive documents         | Compress        | Done   |
| Is it safe to upload a PDF to ChatGPT         | is it safe to upload pdf to chatgpt                                | Split, Organize | Next   |
| Why Safe PDF needs no download                | pdf tools no download, pdf editor works offline in browser         | All tools       | Done   |

### 2. Hidden information

Main page: `/blog/hidden-information-in-pdfs`.

| Post                                    | Searches it answers                                             | Links to | Status |
| --------------------------------------- | --------------------------------------------------------------- | -------- | ------ |
| What a PDF gives away about you         | remove metadata from pdf, pdf metadata remover                  | Organize | Done   |
| How to redact a PDF properly            | how to redact pdf for free, …on mac, …without adobe             | Images   | Done   |
| Does a photo's location end up in a PDF | remove location from photo, photo to pdf                        | Images   | Later  |
| What a PDF password does and doesn't do | pdf password protect, how to send sensitive documents via email | None     | Later  |

### 3. Smaller PDFs

Main page: `/blog/why-is-my-pdf-so-large`. Supports `/compress`.

| Post                                    | Searches it answers                                       | Links to | Status |
| --------------------------------------- | --------------------------------------------------------- | -------- | ------ |
| Why is my PDF so large                  | why is my pdf so large, why is my pdf file so large       | Compress | Done   |
| PDF too large to email                  | pdf too large to email, compress pdf for email attachment | Compress | Next   |
| How to get a PDF under 1 MB or 2 MB     | compress pdf to 1mb, …2mb, …200kb                         | Compress | Next   |
| How to compress a PDF on a Mac          | compress pdf on mac, …preview, …without losing quality    | Compress | Later  |
| Can you compress without losing quality | compress pdf without losing quality                       | Compress | Later  |

### 4. Pages and files

Main page: `/blog/combine-pdfs-without-adobe`. Supports `/merge`, `/split` and `/organize`.

| Post                                    | Searches it answers                                     | Links to | Status |
| --------------------------------------- | ------------------------------------------------------- | -------- | ------ |
| How to combine PDFs without Adobe       | merge pdf without adobe, combine pdf on mac, …on iphone | Merge    | Done   |
| How to extract pages from a PDF         | extract pages from pdf, …mac, …free                     | Split    | Next   |
| How to delete pages from a PDF          | delete pages from pdf, …mac, …on iphone                 | Organize | Later  |
| How to split a scan into separate files | split pdf without adobe                                 | Split    | Later  |

### 5. Signatures and forms

Main page: `/blog/edit-a-signed-pdf`. "Without losing digital signature" comes up for compress, merge and split, and the true answer is that you can't.

| Post                                           | Searches it answers                                           | Links to | Status |
| ---------------------------------------------- | ------------------------------------------------------------- | -------- | ------ |
| Can you edit a signed PDF                      | merge pdf without losing digital signature, compress…, split… | Merge    | Done   |
| How to send a signed contract with other files | merge pdf without removing digital signature                  | Merge    | Later  |
| What flattening a PDF means                    | flatten pdf meaning, flatten pdf online free                  | None     | Later  |

### 6. Photos and scans

Main page: to write. Supports `/images`.

| Post                                  | Searches it answers                       | Links to         | Status |
| ------------------------------------- | ----------------------------------------- | ---------------- | ------ |
| How to turn iPhone photos into a PDF  | photo to pdf iphone                       | Images           | Next   |
| How to send a copy of your passport   | how to send sensitive documents securely  | Images, Compress | Next   |
| How to scan documents with your phone | scan documents to pdf on iphone, …android | Images           | Later  |
| How to turn HEIC into a PDF           | photo to pdf iphone                       | Images           | Later  |

## Tool pages to consider later

"Rotate pdf", "delete pages from pdf" and "reorder pdf pages" are three separate searches, and `/organize` has to answer all of them. Each could have its own page once it can be a tool of its own, opening straight into that job. Three copies of `/organize` with different headings would be worse than one good page.

## Writing a post

Add a Markdown file to `content/blog/`. Its name is its address, and the build adds it to the blog, the sitemap and the related posts.

```md
---
title: Why is my PDF so large
description: One or two sentences for the search result, 70 to 160 characters.
topic: Smaller PDFs
tool: compress
published: 2026-12-22
updated: 2026-12-22
related: combine-pdfs-without-adobe, hidden-information-in-pdfs
---
```

- Answer the question in the first paragraph, then explain.
- Check facts against the source and link to it. Don't claim a test that nobody ran.
- Say when Safe PDF isn't the right tool.
- Change `updated` only when the content really changes.
- Link to the topic's main page and to one tool.
- Add a silent animated explainer near the top and one or two figures in the middle, as inline SVG with its CSS in `src/css/style.css`, since the security policy blocks inline styles. Give each a caption and an `aria-label` that says what it shows.
- A post can set `image` and `imageAlt` for its own 1200 by 630 cover in `src/covers/`.

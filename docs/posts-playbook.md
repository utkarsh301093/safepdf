---
name: publication-posts
description: Write, illustrate and publish a blog post on saasisdying.com or safepdf.dev, and turn it into a YouTube Short. Use for every new or refreshed post on either site, by hand or from a routine. Holds the lessons from the first two posts (Dec 29, 2026) so they aren't repeated.
version: 1 (Dec 29, 2026). Replaces publication-visuals v1.
---

# Posts for saasisdying and Safe PDF

The first two posts took four rounds of feedback. Every rule below comes from one of those rounds. Follow them on the first draft so Utkarsh reviews once.

## 1. Before writing

- Pick the topic from the content plan (Claude Doc "Publication sites: SEO audit and content plan", and safepdf repo docs/content-plan.md). Check Search Console queries if a connector or his Chrome is available.
- Read the site's existing posts on the same topic and the pages you'll cite. Every fact needs a page you actually opened, with its date.
- Read Utkarsh's own pages for his story (saasisdying.com/safepdf, safepdf.dev/about). Never invent his history, dates or numbers.

## 2. Writing rules (his feedback, Dec 29)

- **Complete end to end.** No placeholders, no [brackets], no "add your story here". If a fact is unknown, write around it with what is known. He wants to read a finished post, not a template.
- **Strong opinions with research.** A clear take in the first paragraph, backed by sourced facts. Give the other side credit where it's due. About 1,100 to 1,400 words.
- **Safe PDF limits are "as of today".** Write "As of December 2026, Safe PDF can't..." and end with "I'll update this as Safe PDF adds tools." Never state a limit as permanent.
- **Sources in one list at the end.** Heading "Sources", a line "All read <dates>.", then one line per page with its date and what it was used for. No per-sentence or per-row source tags, no "same page" cells, no source column in tables.
- **No first person in videos and channel copy (his words, Dec 29: "dont use I anywhere, dont say I built it, keep it geeneric").** Scripts, on-screen text, titles and descriptions never say "I" or "I built". Bring Safe PDF in generically, like "That's where Safe PDF comes in" or "Safe PDF works differently". Whether the posts drop first person too is still his call; ask before changing a live post.
- **Disclose bias, generically.** On Safe PDF posts, say early that Safe PDF is the site's own tool, without "I built". On saasisdying, say Safe PDF is never graded in teardowns.
- **His voice** (utkarsh-voice skill): no em-dashes, no colons in body text, no comma before "and", no label-and-colon lead-ins, plain titles, no recap lists. FAQ answers are full sentences.

## 3. Visuals (his feedback, Dec 29)

A post that is only text doesn't ship. Each post has:

0. **Safe PDF uses a light background (his words, Dec 29: "use light background for it, and even for its youtube videos").** Covers, figures and Shorts for Safe PDF use white #FFFFFF with #F0EFFF panels, ink #1F1F33, dim #56555A, purple #5A58E0 / #807FFF accents, Inter. short2.py's palette override is the reference for Shorts. saasisdying keeps its dark palette.
1. **Cover** 1200x630 PNG for og:image and the top of the post. Text template by default (covers.py). Use /gemini on his Mac only when the idea needs a real scene, and keep the title text out of the generated picture.
2. **Silent animated explainer** right after the first paragraph. One inline SVG, 10 to 12 second CSS loop, three captions in turn, last one is the takeaway.
3. **2 to 3 mid-post infographics**, each right after the paragraph it explains: stat strip, flow with moving dashes, quadrant, log bars, or fine/careful/keep-away tiers.
4. **Every Safe PDF post includes the side-by-side**: most online PDF tools upload to their server and keep a copy, Safe PDF works inside the tab and sends 0 bytes (contrast() in components_spdf.py).
5. A caption on every figure that states the finding. A judgment that isn't measured says so ("Placement is my judgment").
6. role="img" plus a full-sentence aria-label on every SVG. prefers-reduced-motion shows the end state. Check overlaps by rendering a still (cairosvg) before shipping. Labels overlapped three times in round one.

Component code: /mnt/project-files/publication-sites/build (components_sid.py, components_spdf.py, covers.py, to_site.py, site_safepdf.py, site_saasisdying.py).

## 4. SEO checklist

- Title under 60 characters (75 hard cap on Safe PDF's test), search phrase first. Meta description 140 to 160 characters (Safe PDF test: 70 to 160).
- One H1. H2s state their point. Headings never skip a level (FAQ questions are H3 under an H2).
- JSON-LD BlogPosting with author, dates, image, mainEntityOfPage. BreadcrumbList on saasisdying.
- og:image set to the post's own cover, with alt text.
- 2 to 3 internal links, plus one cross-link between the two sites where it fits.
- Add the page to the sitemap. Ask before requesting indexing in Search Console (his personal Google account, /u/1/ in his Chrome).

## 5. Site mechanics (learned the hard way)

**safepdf.dev** (repo utkarsh301093/safepdf, Cloudflare Workers deploys main)

- Post = content/blog/<slug>.md with frontmatter: title, description, topic, tool, published, updated, related (3 slugs), image (/covers/<slug>.png), imageAlt. Cover goes in src/covers/.
- CSP is style-src 'self'. No `<style>` blocks and no style="" attributes in the post. Run figures through to_site.csp_safe(), which moves CSS into src/css/style.css under "Figures in blog posts".
- Palette: navy #1f1f33, lime #ccff00, periwinkle #807fff, text periwinkle #5a58e0, lavender #cfcdfe, lavender-soft #f0efff, card #312e4b, muted #56555a. Font Outfit.
- Before pushing anything, docs included: npm ci, npm run build, npm run test:unit, npm run lint (prettier --check covers every file, markdown too; run npx prettier --write on new files). E2E needs a Playwright browser, which the Duet sandbox can't download.
- Update docs/content-plan.md status for the post.

**saasisdying.com** (repo utkarsh301093/saasisdying, private, Astro 5, Workers Builds deploys main)

- Notes section: add an entry to src/lib-notes.ts, the body HTML (with SVG) in src/notes/<slug>.html, and a page in src/pages/notes/<slug>.astro copied from the first one. Cover in public/img/notes/<slug>.png. The sitemap picks notes up from lib-notes.ts.
- Inline styles are allowed. Map figure colours to the design system: void #0E0F0D, panel #151713, line #2A2C27, ink #E9E7DF, dim #8D8F86, sodium #FFB000; fonts var(--font-display) Chakra Petch, var(--font-sans) Geist.
- npm ci && npm run build before pushing.

Both: commit with the Co-Authored-By line, push to main, wait for the deploy check, then open the live page and the sitemap in the browser before reporting it live.

## 6. Approval

- Drafts go to him as a private preview first. Publishing a post or a video publicly needs his yes each time. A standing rule can't cover it.
- After his yes, publish, check live, report links. Don't ask again for the same posts.

## 7. Video for each post (YouTube Short)

- 1080x1920, 35 to 50 seconds, one idea from the post, burned-in captions (most people watch muted), end card with the site address.
- Reuse the post's hero animation and infographics as the scenes, drawn frame by frame (deterministic render(t), no real-time capture).
- Voiceover from Google AI Studio's speech generation in his Chrome. Script about 110 words, plain and spoken, in his voice rules.
- SaaS is Dying channel exists. Safe PDF and Learning Games channels are his to create. Until the Safe PDF channel exists, Safe PDF topics go on SaaS is Dying.
- Upload as Unlisted and show him. Going Public, or scheduling to go Public, still needs his yes for each Short.
- When he says yes, slot it after the existing queue (his preference, Dec 29): find the last scheduled Short in YouTube Studio and schedule the new one for the next day at 12:00 PM, the time the queue uses.
- Title under 70 characters with no hashtags, description with the post link and hashtags only at the very end (typing # opens a suggestion list that swallows later typing). Audience: not made for kids.
- Voice: AI Studio (Gemini 3.8 Flash TTS, voice Fola) in his Chrome. The Chrome extension won't pass audio data out of the page, so download it there and ask him to attach the WAV, unless he has picked another way.
- Render: deterministic frames with cairosvg (fonts from @fontsource in the saasisdying repo, converted to TTF) and ffmpeg at CRF 22, which keeps the file under the 3.8 MB upload limit. cairosvg ignores paint-order, so captions have no outline. Set sentence times by hand against ffmpeg silencedetect pauses. Code: publication-sites/videos/*/.

## 8. learngames.app (added Dec 29, 2026)

- The site is **learngames.app** (repo utkarsh301093/learngames, public, plain static HTML, Cloudflare Workers serves main per wrangler.jsonc). learninggames.app is a parked domain for sale, not his. Never link or print it.
- Posts are rules pages at /<game>/rules/index.html with cover.png beside them. Build with build/build_lg.py from a draft .md with [HERO]/[SCALE]/[FLOW]/[GROUPS] slots; figures in build/components_lg.py (yellow #ffc629 table, ink #1b1418, red #d12c1b, Londrina Solid headings, Figtree body). Rules come from <game>/lesson.md (or the SAY lines in index.html), then one fresh check of the publisher's rules. Unofficial-guide line and "follow your box" on every page. Original art only.
- Write for the most common player count (usually 4), with a figure for how setup scales.
- Never edit games.js or covers/ (generated by make-home.mjs). *.md files are kept off the site by .assetsignore.
- Videos: record the lesson's Auto mode (existing animation + recorded narration clips) on his Mac. No new voice. Channel is his to create.

# Safe PDF

The Safe PDF tool to compress, merge, split and organize PDFs. Your files stay on your device: no uploads, no account. It even works with your Wi-Fi off. The site is made for [safepdf.dev](https://safepdf.dev).

Uploading your most sensitive documents to a random website is scary. You don't know what they might do with them. That's why, Safe PDF.

Most online PDF tools send your file to a server. Safe PDF doesn't have one: it's a static site, and your browser does the work.

## Features

- **Compress** a PDF of up to 100 MB. _Low_ rewrites the file and keeps its text. _Medium_ (100 dpi) and _High_ (72 dpi) also try turning each page into an image, and keep whichever version is smaller.
- **Merge** any number of PDFs, in the order you choose.
- **Split** a PDF into parts, or take out the pages you need.
- **Organize** pages: reorder, rotate or delete them.
- **Images to PDF** puts each photo on its own A4 page, without hidden details such as location.
- **Works offline** after the first visit, and can be installed as an app.
- No account or ads. Google Analytics counts visits and never sees your files.

## Privacy

- PDFs are read, changed and saved in browser memory. No code sends them anywhere.
- Fonts and libraries are served from the site itself. The only other company that sees your visit is Google, through Google Analytics, which counts page views. Download, form and search tracking are off, so file names never reach it.
- A [Content Security Policy](src/_headers) tells the browser to block connections to any other site except Google Analytics.
- The browser tests fail if a page makes a request to another site. Analytics loads only on safepdf.dev, so it never runs in the tests.

The web host still sees ordinary requests for pages, including IP addresses, as it does for any website.

## Known limits

- Password-protected PDFs aren't supported. Remove the protection first.
- Pages that become images lose selectable text, links and form fields.
- Merging, splitting and organizing copy pages only. Bookmarks are dropped, and fillable forms may stop working.
- Every tool invalidates digital signatures.

## Development

You need Node.js 22.13 or newer.

```sh
npm install
npm run dev
```

The site is then at http://localhost:4173. Saving a file rebuilds it; reload the page to see the change. The service worker keeps serving the version it cached, so tick "Bypass for network" (Chrome: DevTools → Application → Service workers) while developing.

| Command          | What it does                                              |
| ---------------- | --------------------------------------------------------- |
| `npm run build`  | Creates the production site in `dist/`                    |
| `npm run serve`  | Serves `dist/` with the same headers and URLs as the host |
| `npm run lint`   | Checks code and formatting                                |
| `npm run format` | Fixes formatting                                          |
| `npm test`       | Runs unit and browser tests                               |

The browser tests need Chromium once: `npx playwright install chromium`.

## How it's organised

It's plain HTML, CSS and JavaScript modules, with no framework or bundler.

```text
src/              The site
  *.html, js/*.js One page and script for each tool
  js/lib/         PDF work and shared page behaviour
  sw.js           Offline support
  _headers        Security headers
content/blog/     Blog posts, in Markdown
scripts/          Build and local server
tests/            Unit and browser tests
```

The build copies `src/` to `dist/`, turns the posts in `content/blog/` into pages, adds the libraries and fonts from `node_modules`, and lists the files to keep offline. It also writes the sitemap, so new pages appear in it on their own.

The [content plan](docs/content-plan.md) says what the blog covers and how to add a post. `content/shell.html` holds the menu, footer and page details the blog shares, so change it together with the pages in `src/`.

[pdf-lib](https://github.com/Hopding/pdf-lib) edits PDFs and [PDF.js](https://github.com/mozilla/pdf.js) draws them. [Marked](https://github.com/markedjs/marked) turns posts into HTML during the build and isn't sent to visitors. The font is Outfit. The licences of everything sent to visitors are included in the build.

## Deploying

See [docs/deploy.md](docs/deploy.md).

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE)

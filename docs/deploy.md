# Deploying to Cloudflare

The site is static files, served by Cloudflare Workers static assets. [`wrangler.jsonc`](../wrangler.jsonc) holds the settings.

## First time

1. In the Cloudflare dashboard, go to **Workers & Pages**, create an application and import the GitHub repository.
2. Set:
   - Project name: `safepdf` (it must match `name` in `wrangler.jsonc`)
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy`
3. Deploy. There's no `workers.dev` address to check, because `workers_dev` is off in `wrangler.jsonc`.
4. In the project, go to **Settings → Domains & Routes**, add a **custom domain** and enter `safepdf.dev`. Cloudflare creates the DNS record and certificate.

After that, every push to `main` deploys. If one doesn't, check that Cloudflare's app can see this repository in GitHub under **Settings → Applications → Cloudflare Workers and Pages**.

To deploy from a computer instead (Node.js 22 or newer), run `npm run build`, then `npx wrangler deploy`.

## Search engines

1. In Cloudflare, open **SSL/TLS → Edge Certificates** for `safepdf.dev` and turn on **Always Use HTTPS**, so the `http://` address redirects instead of serving a second copy of the site.
2. In [Google Search Console](https://search.google.com/search-console), add `safepdf.dev` as a **Domain** property and verify it with the DNS record it gives you. This adds nothing to the pages.
3. Under **Sitemaps**, submit `https://safepdf.dev/sitemap.xml`. Then inspect the home page, the tools and the blog, and request indexing for each.
4. In [Bing Webmaster Tools](https://www.bing.com/webmasters), import the site from Search Console.

## Keep these off

For `safepdf.dev`, leave Cloudflare Web Analytics, Rocket Loader and Zaraz off. They add scripts the privacy copy doesn't mention, and the security policy should block most of what they add, but don't rely on that. Google Analytics is added in the code instead (`src/js/analytics.js`). In its web stream settings, keep file downloads, form interactions and site search off, so file names never reach Google.

## After deploying

- Open `/`, `/compress` and `/merge`, and compress and merge a real file.
- In the browser's network tab, check that every request goes to `safepdf.dev`.
- Turn off the internet, reload and try again.

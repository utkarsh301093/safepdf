# Deploying to Cloudflare

The site is static files, served by Cloudflare Workers static assets. [`wrangler.jsonc`](../wrangler.jsonc) holds the settings.

## First time

1. In the Cloudflare dashboard, go to **Workers & Pages**, create an application and import the GitHub repository.
2. Set:
   - Project name: `safepdf` (it must match `name` in `wrangler.jsonc`)
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy`
3. Deploy, then check the `workers.dev` address it gives you.
4. In the project, go to **Settings → Domains & Routes**, add a **custom domain** and enter `safepdf.dev`. Cloudflare creates the DNS record and certificate.

After that, every push to `main` deploys.

To deploy from a computer instead (Node.js 22 or newer), run `npm run build`, then `npx wrangler deploy`.

## Keep these off

For `safepdf.dev`, leave Web Analytics, Rocket Loader and Zaraz off. They add scripts to the pages, which would make the privacy claims untrue. The security policy should block most of what they add, but don't rely on that.

## After deploying

- Open `/`, `/compress` and `/merge`, and compress and merge a real file.
- In the browser's network tab, check that every request goes to `safepdf.dev`.
- Turn off the internet, reload and try again.

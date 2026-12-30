# Contributing

Bug reports, fixes and new tools are welcome. For anything large, open an issue first so we can agree on the approach.

## Making a change

1. Set the project up as described in the [README](README.md#development).
2. Make the change, with a test if it affects behaviour.
3. Run `npm run lint` and `npm test`.
4. Open a pull request that says what changed and why.

## Ground rules

- Files must never leave the visitor's device.
- Google Analytics (`src/js/analytics.js`) is the only outside script. Add no other analytics or requests to other sites. Add libraries through npm and `scripts/build.mjs`, not a CDN.
- Everything must work offline, with a keyboard, and on a phone.
- Keep text plain and accurate. If a tool loses something, such as selectable text, say so on the page.

## Reporting problems

Don't attach private PDFs to an issue: they would be public. Describe the file or make an example without personal details.

Report security problems privately through **Security → Report a vulnerability** on GitHub, not in a public issue.

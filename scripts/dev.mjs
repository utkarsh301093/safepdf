// Builds and serves the site. `npm run dev` restarts this whenever a source file changes.
import { build } from './build.mjs';
import { serve } from './serve.mjs';

await build();
await serve(Number(process.env.PORT ?? 4173));

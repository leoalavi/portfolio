import { defineCloudflareConfig } from '@opennextjs/cloudflare';
import staticAssetsIncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache';

/**
 * OpenNext adapter configuration for Cloudflare Workers.
 * `buildCommand` is pinned to the plain `next build` script so OpenNext's
 * internal build can never recurse into the Cloudflare build.
 *
 * Every page is prerendered, so pages are served from the build's static cache
 * and never re-rendered. Without it a cancelled request could leave a pending
 * render behind that made later visitors get a 500. The cache is uploaded by
 * `opennextjs-cloudflare deploy`; plain `wrangler deploy` would skip it.
 */
const config = {
  ...defineCloudflareConfig({
    incrementalCache: staticAssetsIncrementalCache,
    enableCacheInterception: true,
  }),
  buildCommand: 'npm run build',
};

export default config;

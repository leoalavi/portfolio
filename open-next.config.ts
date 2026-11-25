import { defineCloudflareConfig } from '@opennextjs/cloudflare';

/**
 * OpenNext adapter configuration for Cloudflare Workers.
 * `buildCommand` is pinned to the plain `next build` script so OpenNext's
 * internal build can never recurse into the Cloudflare build.
 */
const config = {
  ...defineCloudflareConfig(),
  buildCommand: 'npm run build',
};

export default config;

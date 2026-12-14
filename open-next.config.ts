// OpenNext config for the dailyworld Worker.
//
// Every page is prerendered at build time and nothing revalidates, so pages are
// read from the static-assets incremental cache instead of being rendered on
// each request. With the default "dummy" cache the Worker re-rendered every page
// per request, which intermittently exceeded the Workers CPU limit and returned
// 500 errors. Cache interception serves those prerendered pages without loading
// the Next.js server at all.
import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});

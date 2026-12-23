import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");

// Without the cache every visit re-renders the page, which caused live 500s.
test("prerendered pages are served from the static cache, which the deploy uploads", () => {
  const config = read("../open-next.config.ts");
  assert.match(config, /incrementalCache: staticAssetsIncrementalCache/);
  assert.match(config, /enableCacheInterception: true/);
  const { scripts } = JSON.parse(read("../package.json"));
  assert.match(scripts["cf:deploy"], /opennextjs-cloudflare deploy$/);
});

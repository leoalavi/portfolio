import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import nextConfig from "../next.config.ts";

const [rule] = await nextConfig.headers();
const headers = Object.fromEntries(rule.headers.map((h) => [h.key, h.value]));

test("every page gets the security headers", () => {
  assert.equal(rule.source, "/(.*)");
  assert.equal(headers["X-Content-Type-Options"], "nosniff");
  assert.equal(headers["X-Frame-Options"], "DENY");
  assert.match(headers["Strict-Transport-Security"], /max-age=31536000/);
  assert.match(headers["Content-Security-Policy"], /frame-ancestors 'none'/);
  assert.doesNotMatch(headers["Content-Security-Policy"], /unsafe-eval/);
});

test("the contact form can still open the visitor's email app", () => {
  assert.match(headers["Content-Security-Policy"], /form-action 'self' mailto:/);
});

test("static files get the headers Cloudflare serves without the Worker", () => {
  const file = readFileSync(new URL("../public/_headers", import.meta.url), "utf8");
  for (const name of ["X-Content-Type-Options", "X-Frame-Options", "Strict-Transport-Security"]) {
    assert.ok(file.includes(`${name}: ${headers[name]}`), name);
  }
});

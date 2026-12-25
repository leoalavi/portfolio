import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");

test("the old CIFAR-10 project address redirects to VisionBench", () => {
  assert.match(
    read("../next.config.ts"),
    /source: "\/projects\/cifar-10-image-classification",\s+destination: "\/projects\/visionbench",\s+statusCode: 301/,
  );
});

test("KnowledgeFlow is not presented as deployed", () => {
  const data = read("../src/lib/data.ts");
  const entry = data.slice(data.indexOf("  knowledgeflow: {"), data.indexOf("export interface ResumeProject"));
  assert.match(entry, /has not been deployed to AWS; deployment is planned for 2027/);
  assert.doesNotMatch(entry, /demo:/);
});

test("the resume page uses the current project wording", () => {
  const data = read("../src/lib/data.ts");
  const resume = data.slice(data.indexOf("export const resumeProjects"), data.indexOf("export interface Experience"));
  assert.match(resume, /97\.47% test accuracy on CIFAR-10 with DINOv2/);
  assert.match(resume, /168 automated tests and locally validated AWS service integrations/);
  assert.doesNotMatch(data, /CIFAR-10 Image Classification|CIFAR-10-Image-Classification/);
});

test("the resume download is the approved PDF", () => {
  const pdf = readFileSync(new URL("../public/Leo_Resume.pdf", import.meta.url));
  assert.equal(
    createHash("sha256").update(pdf).digest("hex"),
    "d021df85bdafa1618c77bd1439324369bc0460e6c367e7325ab989a6eec66ce2",
  );
});

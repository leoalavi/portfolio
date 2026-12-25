import assert from "node:assert/strict";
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
  const entry = data.slice(data.indexOf("  knowledgeflow: {"), data.indexOf("export const cifar10ResumeEntry"));
  assert.match(entry, /has not been deployed to AWS; deployment is planned for 2027/);
  assert.doesNotMatch(entry, /demo:/);
});

test("the resume keeps its original project entry", () => {
  assert.match(read("../src/app/resume/ResumeClient.tsx"), /cifar10ResumeEntry,\n\];/);
  assert.match(read("../src/lib/data.ts"), /cifar10ResumeEntry: Project = \{[^]*87\.48% test accuracy/);
});

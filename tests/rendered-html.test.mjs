import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

test("exports a complete GitHub Pages site", async () => {
  const html = await readFile(new URL("out/index.html", root), "utf8");

  assert.match(html, /RefRetouch/);
  assert.match(html, /ECCV 2026/);
  assert.match(html, /Personalized image retouching/i);
  assert.match(html, /refretouch-paper\.pdf/);
  assert.match(html, /image retouching is subjective/i);
  assert.match(html, /github\.com\/tememuruts\/RefRetouch/);
  assert.match(html, /32\.42/);
  assert.match(html, /25\.27/);
  assert.match(html, /1\.72/);
  assert.match(html, /Related work and benchmarks/);
  assert.doesNotMatch(html, /codex-preview|SkeletonPreview|Starter Project/);

  await Promise.all([
    access(new URL("out/refretouch-paper.pdf", root)),
    access(new URL("out/media/teaser.jpg", root)),
    access(new URL("out/media/architecture.jpg", root)),
    access(new URL("out/media/retrieval.jpg", root)),
    access(new URL("out/media/retrieval-extended.jpg", root)),
    access(new URL("out/og-v2.png", root)),
  ]);
});

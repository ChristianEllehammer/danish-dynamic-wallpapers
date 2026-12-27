import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import { Script, createContext, runInContext } from "node:vm";

const docs = new URL("../docs/", import.meta.url);

function asset(reference, source) {
  if (!reference || reference.startsWith("#")) return;
  const url = new URL(reference, new URL(source, docs));
  if (url.protocol !== "file:") return;
  url.hash = "";
  url.search = "";
  assert.ok(url.href.startsWith(docs.href), `${source}: path points outside docs: ${reference}`);
  const file = url.pathname.endsWith("/") ? new URL("index.html", url) : url;
  const info = statSync(file, { throwIfNoEntry: false });
  assert.ok(info?.isFile() && info.size > 0, `${source}: missing or empty file ${reference}`);
}

function read(path) {
  asset(path, "index.html");
  return readFileSync(new URL(path, docs), "utf8");
}

for (const path of ["index.html", "history.html", "credits.html", "story.html"]) {
  const page = read(path);
  for (const [, url] of page.matchAll(/\b(?:href|src)="([^"]+)"/g)) asset(url, path);
  for (const [, code] of page.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)) {
    new Script(code, { filename: path });
  }
}

function checkMedia(value, source) {
  if (typeof value === "string" && /^(img|video)\//.test(value)) asset(value, source);
  if (value !== null && typeof value === "object") {
    for (const child of Object.values(value)) checkMedia(child, source);
  }
}

const site = JSON.parse(read("data.json"));
checkMedia(site, "data.json");
checkMedia(JSON.parse(read("history.json")), "history.json");
for (const place of site.places) {
  for (const [season, edition] of Object.entries(place.editions)) {
    const name = `${place.id} ${season}`;
    assert.ok(edition.frames[edition.start], `${name}: initial image is missing`);
    if (edition.play) assert.equal(edition.play.length, edition.frames.length, `${name}: playback length`);
  }
}

const context = createContext();
for (const path of ["story-data.js", "story-depth.js", "story-archive.js"]) {
  runInContext(read(path), context, { filename: path, timeout: 1000 });
}
const { storyChapters, storyScenes, storyDepth } = runInContext(
  "({ storyChapters, storyScenes, storyDepth })", context,
);
for (const [key] of storyChapters) {
  const scene = storyScenes[key];
  if (!scene) continue;
  assert.ok(storyDepth[key], `${key}: missing reading notes`);
  assert.ok(scene.versions[scene.initial ?? scene.after], `${key}: missing initial image`);
  if (scene.before !== null) assert.ok(scene.versions[scene.before], `${key}: missing comparison image`);
  for (const version of scene.versions) {
    asset(`img/story/${version.file}.webp`, "story.html");
    if (version.animated) asset(`img/story/${version.animated}.webp`, "story.html");
    if (scene.mode !== "day" && scene.mode !== "workflow") {
      asset(`img/story/${version.thumb || version.file}-thumb.webp`, "story.html");
    }
  }
}

console.log("Site scripts, media links, playback sequences and story images passed.");

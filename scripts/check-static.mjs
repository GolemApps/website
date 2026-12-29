import fs from "node:fs";
import assert from "node:assert/strict";
import server from "../.prerender/entry-server.cjs";
for (const route of server.publicRoutes) {
  const file = route === "/" ? "dist/index.html" : "dist" + route + ".html";
  const html = fs.readFileSync(file, "utf8");
  assert.match(html, /<title[^>]*>.+?<\/title>/);
  assert.match(html, /rel="canonical"/);
  assert.match(html, /application\/ld\+json/);
  assert.ok(html.includes('id="root"') && !html.includes('<div id="root"></div>'));
}
assert.ok(fs.existsSync("dist/sitemap.xml"));
assert.ok(fs.existsSync("dist/404.html"));
console.log("Static HTML verified for " + server.publicRoutes.length + " routes.");

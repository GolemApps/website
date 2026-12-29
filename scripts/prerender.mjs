import fs from "node:fs";
import path from "node:path";
import server from "../.prerender/entry-server.cjs";
const { render, publicRoutes } = server;
const template = fs.readFileSync("dist/index.html", "utf8");
// Include route styles in the initial HTML, including styles from lazy chunks.
const extraStyles = fs.readdirSync("dist/assets").filter(file => file.endsWith(".css") && !template.includes("/assets/" + file))
  .map(file => '<link rel="stylesheet" href="/assets/' + file + '">').join("\n");
for (const route of [...publicRoutes, "/404"]) {
  const {html, helmet} = await render(route);
  const head = ["title","meta","link","script"].map(key => helmet?.[key]?.toString() ?? "").join("\n");
  const document = template.replace(/<title>.*?<\/title>/s, "").replace("</head>", head + "\n" + extraStyles + "\n</head>")
    .replace('<div id="root"></div>', () => '<div id="root">' + html + '</div>');
  const file = route === "/" ? "dist/index.html" : "dist" + route + ".html";
  fs.mkdirSync(path.dirname(file), {recursive:true});
  fs.writeFileSync(file, document);
}
const urls = publicRoutes.filter(p => !p.endsWith("/terms") && !p.endsWith("/privacy-policy") || p.startsWith("/scan-tracker/"));
fs.writeFileSync("dist/sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map(p => "  <url><loc>https://utilitysoftlabs.com" + p + "</loc></url>").join("\n") + "\n</urlset>\n");

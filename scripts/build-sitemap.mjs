#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const domain = "https://proxy.prismvia.eu.cc";
function walk(d, rel = "") {
  const out = [];
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (e.name.startsWith(".") || e.name === "node_modules" || e.name === "scripts") continue;
    const full = path.join(d, e.name);
    const r = rel ? `${rel}/${e.name}` : e.name;
    if (e.isDirectory()) out.push(...walk(full, r));
    else if (e.isFile() && e.name.endsWith(".html") && !/^google[a-f0-9]+\.html$/i.test(e.name)) out.push(r);
  }
  return out;
}
const files = walk(root).sort();
const today = new Date().toISOString().slice(0, 10);
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${files.map((f) => `  <url>\n    <loc>${f === "index.html" ? `${domain}/` : `${domain}/${f}`}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${f === "index.html" ? "1.0" : f.startsWith("tools/") ? "0.9" : "0.8"}</priority>\n  </url>`).join("\n")}\n</urlset>\n`;
fs.writeFileSync(path.join(root, "sitemap.xml"), xml, "utf8");
console.log(`Generated ProxyForge sitemap.xml with ${files.length} URLs.`);

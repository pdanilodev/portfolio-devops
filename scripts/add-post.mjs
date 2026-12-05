#!/usr/bin/env node
// Adiciona (ou atualiza) uma publicação do LinkedIn em assets/data/posts.json.
// Uso: node scripts/add-post.mjs --url <link> --date AAAA-MM-DD --text "<texto>" [--image assets/img/posts/x.jpg]
import { readFile, writeFile } from "node:fs/promises";
import { parseArgs } from "node:util";

const FILE = new URL("../assets/data/posts.json", import.meta.url);
const MAX_POSTS = 12;

const { values } = parseArgs({
  options: {
    url: { type: "string" },
    date: { type: "string" },
    text: { type: "string" },
    image: { type: "string", default: "" },
  },
});

const fail = (msg) => { console.error(`erro: ${msg}`); process.exit(1); };
const url = (values.url || "").trim();
const date = (values.date || new Date().toISOString().slice(0, 10)).trim();
const text = (values.text || "").replace(/\r\n/g, "\n").trim();
const image = (values.image || "").trim();

if (!/^https:\/\/(www\.)?linkedin\.com\//.test(url)) fail("--url precisa ser um link https do linkedin.com");
if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) fail("--date precisa estar no formato AAAA-MM-DD");
if (!text) fail("--text é obrigatório");
if (text.length > 3000) fail("--text passou de 3000 caracteres");
if (image && !/^assets\/img\/posts\/[\w.-]+\.(jpe?g|png|webp)$/.test(image)) fail("--image deve ficar em assets/img/posts/");

const posts = JSON.parse(await readFile(FILE, "utf8"));
const post = { url, date, text, ...(image ? { image } : {}) };
const next = [post, ...posts.filter((p) => p.url !== url)]
  .sort((a, b) => b.date.localeCompare(a.date))
  .slice(0, MAX_POSTS);

await writeFile(FILE, `${JSON.stringify(next, null, 2)}\n`);
console.log(`ok: ${posts.some((p) => p.url === url) ? "atualizado" : "adicionado"} (${next.length} posts no total)`);

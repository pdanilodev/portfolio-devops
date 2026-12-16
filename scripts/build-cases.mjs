#!/usr/bin/env node
// Gera uma página estática por projeto (projects/<slug>.html) a partir de assets/data/projects.json.
// Uso: npm run build:cases   ·   O CI falha se os arquivos gerados estiverem desatualizados.
import { readFile, writeFile, mkdir, readdir, rm } from "node:fs/promises";
import { createHash } from "node:crypto";

const root = new URL("../", import.meta.url);
const projects = JSON.parse(await readFile(new URL("assets/data/projects.json", root), "utf8"));
// Versão curta (hash) de cada CSS/JS, para o navegador baixar a versão nova a cada mudança.
const ASSETS = ["assets/css/style.css", "assets/js/main.js", "assets/js/theme.js", "assets/js/case.js"];
const ver = {};
for (const a of ASSETS) ver[a] = createHash("sha256").update(await readFile(new URL(a, root))).digest("hex").slice(0, 8);
const stamp = (html, prefix = "") =>
  ASSETS.reduce((h, a) => h.replace(new RegExp(`(${prefix}${a.replace(/[.]/g, "\\.")})(\\?v=[0-9a-f]+)?"`, "g"), `$1?v=${ver[a]}"`), html);

let index = await readFile(new URL("index.html", root), "utf8");
index = stamp(index);
await writeFile(new URL("index.html", root), index);
const sprite = index.match(/<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" style="display:none"[\s\S]*?<\/svg>/)?.[0];
if (!sprite) throw new Error("sprite de ícones não encontrado no index.html");

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const md = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const icon = ([name, label]) =>
  `<li title="${esc(label)}"><span class="ti" role="img" aria-label="${esc(label)}" style="-webkit-mask-image:url(../assets/icons/${name}.svg);mask-image:url(../assets/icons/${name}.svg)"></span></li>`;
const flow = (arch) =>
  `<ol class="flow">${arch.map((n, i) => `<li class="flow__node${i === Math.floor(arch.length / 2) ? " flow__node--hl" : ""}">${esc(n)}</li>`).join("")}</ol>`;

function block(b, p) {
  if (b.p) return `<p>${md(b.p)}</p>`;
  if (b.h3) return `<h3>${esc(b.h3)}</h3>`;
  if (b.list) return `<ul class="case__list">${b.list.map((li) => `<li>${md(li)}</li>`).join("")}</ul>`;
  if (b.tree) return `<pre class="case__tree"><code>${esc(b.tree)}</code></pre>`;
  if (b.flow) return `<div class="case__flow">${flow(p.arch)}</div>`;
  if (b.proofs) return `<ul class="proofs">${b.proofs.map(([t, d]) => `<li><svg class="ic"><use href="#i-check"/></svg><div><b>${esc(t)}</b><span>${esc(d)}</span></div></li>`).join("")}</ul>`;
  throw new Error(`bloco desconhecido em ${p.slug}: ${JSON.stringify(b)}`);
}

function title(p) {
  const t = esc(p.title);
  const h = p.highlight && esc(p.highlight);
  return h && t.includes(h) ? t.replace(h, `<mark>${h}</mark>`) : t;
}

function page(p, i) {
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  return `<!DOCTYPE html>
<html lang="pt-BR" data-theme="light">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1"/>
  <title>${esc(p.title)} · Pablo Danilo</title>
  <meta name="description" content="${esc(p.summary)}"/>
  <meta name="theme-color" content="#F4F4F0"/>
  <meta property="og:type" content="article"/>
  <meta property="og:title" content="${esc(p.title)} · Pablo Danilo"/>
  <meta property="og:description" content="${esc(p.summary)}"/>
  <meta property="og:image" content="https://pdanilo.com/assets/img/og.jpg"/>
  <meta property="og:url" content="https://pdanilo.com/projects/${p.slug}"/>
  <link rel="canonical" href="https://pdanilo.com/projects/${p.slug}"/>
  <link rel="icon" type="image/svg+xml" href="../favicon.svg"/>
  <link rel="preload" href="../assets/fonts/geist-sans-latin-600-normal.woff2" as="font" type="font/woff2" crossorigin/>
  <link rel="stylesheet" href="../assets/css/style.css"/>
  <script src="../assets/js/theme.js"></script>
</head>
<body class="case-page">
${sprite}
  <a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
  <div class="grain" aria-hidden="true"></div>
  <div class="progress" aria-hidden="true"><span id="progress"></span></div>

  <header class="header" id="header">
    <div class="header__inner">
      <a class="brand" href="../index.html" aria-label="Pablo Danilo, voltar ao início">
        <img class="brand__mark" src="../assets/img/logo.svg" alt="" width="32" height="32"/>
        <span class="brand__text"><b>Pablo Danilo</b><small><i class="dot dot--live" aria-hidden="true"></i>DevOps Engineer</small></span>
      </a>
      <div class="header__actions">
        <button class="icon-btn" id="themeToggle" type="button" aria-label="Alternar tema claro/escuro">
          <svg class="ic ic--sun"><use href="#i-sun"/></svg>
          <svg class="ic ic--moon"><use href="#i-moon"/></svg>
        </button>
        <a class="btn btn--dark btn--sm" href="../index.html#contato">Contato</a>
      </div>
    </div>
  </header>

  <main id="conteudo" class="case">
    <div class="container">
      <a class="case__back" href="../index.html#projetos">← Voltar aos projetos</a>
      <p class="case__badge">${esc(p.badge)}</p>
      <h1 class="case__title">${title(p)}</h1>
      <p class="case__subtitle">${esc(p.subtitle)}</p>
      <ul class="case__icons">${p.icons.map(icon).join("")}</ul>

      <div class="case__cover${p.featured ? " case__cover--blue" : ""}">
        <span class="project__mark" aria-hidden="true">${esc(p.mark)}</span>
        ${flow(p.arch)}
      </div>

      <div class="case__layout">
        <nav class="case__toc" aria-label="Nesta página">
          <p>nesta página</p>
          <ol>${p.sections.map((s) => `<li><a href="#${s.id}">${esc(s.title)}</a></li>`).join("")}</ol>
          ${p.links.length ? `<div class="case__links">${p.links.map(([t, u]) => `<a class="btn btn--ghost btn--sm" href="${esc(u)}" target="_blank" rel="noopener">${esc(t)} <svg class="ic"><use href="#i-external"/></svg></a>`).join("")}</div>` : ""}
        </nav>
        <article class="case__body">
${p.sections.map((s) => `          <section id="${s.id}" class="case__section">
            <h2>${esc(s.title)}</h2>
            ${s.blocks.map((b) => block(b, p)).join("\n            ")}
          </section>`).join("\n")}
        </article>
      </div>

      <nav class="case__pager" aria-label="Outros projetos">
        <a href="${prev.slug}.html"><span>← anterior</span><b>${esc(prev.title)}</b></a>
        <a href="${next.slug}.html"><span>próximo →</span><b>${esc(next.title)}</b></a>
      </nav>
    </div>
  </main>

  <footer class="footer">
    <div class="container footer__inner">
      <a class="logo" href="../index.html" aria-label="Voltar ao início"><img src="../assets/img/logo.svg" alt="" width="24" height="24"/><span class="logo__text">pdanilo.com</span></a>
      <p class="footer__meta">© 2026 Pablo Danilo · página gerada a partir de projects.json</p>
      <a class="footer__top" href="#conteudo">Voltar ao topo ↑</a>
    </div>
  </footer>
  <script src="../assets/js/case.js" defer></script>
</body>
</html>
`;
}

const outDir = new URL("projects/", root);
await mkdir(outDir, { recursive: true });
const keep = new Set(projects.map((p) => `${p.slug}.html`));
for (const f of await readdir(outDir)) if (f.endsWith(".html") && !keep.has(f)) await rm(new URL(f, outDir));
for (const [i, p] of projects.entries()) await writeFile(new URL(`${p.slug}.html`, outDir), stamp(page(p, i), "\\.\\./"));
console.log(`ok: ${projects.length} páginas de case geradas em projects/`);

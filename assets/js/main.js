/* Pablo Danilo — Portfólio
   JS puro, sem dependências. */
(() => {
  "use strict";

  const root = document.documentElement;
  root.classList.remove("no-js");
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* storage indisponível */ } },
    sget(k) { try { return sessionStorage.getItem(k); } catch { return null; } },
    sset(k, v) { try { sessionStorage.setItem(k, v); } catch { /* storage indisponível */ } },
  };

  /* ---------- Tema ---------- */
  const themeBtn = $("#themeToggle");
  themeBtn.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    store.set("pd-theme", next);
  });

  /* ---------- Utilidades ---------- */
  const esc = (s) => String(s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  const icon = (name, label) => `<span class="ti" role="img" aria-label="${esc(label || name)}" style="-webkit-mask-image:url(assets/icons/${name}.svg);mask-image:url(assets/icons/${name}.svg)"></span>`;

  /* ---------- Stack por etapa do ciclo DevOps ---------- */
  const PHASES = [
    { id: "plan", group: "dev", title: "Plan", desc: "Organizar o trabalho e documentar processos.",
      tools: [["git", "Git"], ["github", "GitHub"]],
      used: ["Documentação e padronização de rotinas técnicas no estágio", "Contratos de operação e roteiros de estudo no OpsDesk Lab"] },
    { id: "code", group: "dev", title: "Code", desc: "Automatizar tarefas e descrever infraestrutura como código.",
      tools: [["python", "Python"], ["bash", "Bash"], ["terraform", "Terraform"], ["yaml", "YAML"]],
      used: ["APIs em Python com FastAPI (home lab e pipeline DevSecOps)", "Infraestrutura AWS em Terraform: VPC, subnet, security group e EC2", "Manifests YAML para Kubernetes e OpenShift"] },
    { id: "build", group: "dev", title: "Build", desc: "Transformar código em artefatos que rodam em qualquer lugar.",
      tools: [["docker", "Docker"], ["nginx", "Nginx"]],
      used: ["Imagens Docker e Docker Compose em todos os projetos", "Stack de observabilidade inteira em containers no Raspberry Pi", "Imagem multi-arch (amd64/arm64) deste site"] },
    { id: "test", group: "dev", title: "Test", desc: "Garantir que nada quebrado chega em produção.",
      tools: [["pytest", "Pytest"], ["githubactions", "GitHub Actions"]],
      used: ["Pytest e Ruff como portões da pipeline da API", "Lint de HTML, CSS e JS e smoke test do container neste site"] },
    { id: "release", group: "ops", title: "Release", desc: "Empacotar, versionar e publicar o que vai para produção.",
      tools: [["githubactions", "GitHub Actions"], ["jenkins", "Jenkins"], ["github", "GHCR"]],
      used: ["Imagens publicadas no GHCR a cada push aprovado", "Jenkinsfile no projeto Flask + MySQL"] },
    { id: "deploy", group: "ops", title: "Deploy", desc: "Colocar a aplicação no ar, de forma repetível.",
      tools: [["openshift", "OpenShift"], ["kubernetes", "Kubernetes"], ["terraform", "Terraform"], ["amazonwebservices", "AWS"], ["azure", "Azure"], ["googlecloud", "GCP"]],
      used: ["OpenShift no trabalho, num ambiente multi-cloud (Azure, AWS e GCP)", "5 pods Nginx no Kubernetes do home lab", "Aplicação em produção numa instância EC2"] },
    { id: "operate", group: "ops", title: "Operate", desc: "Manter servidores, redes e serviços de pé.",
      tools: [["ubuntu", "Ubuntu"], ["linux", "Linux"], ["raspberrypi", "Raspberry Pi"], ["openshift", "OpenShift"]],
      used: ["Administração de servidores Ubuntu Linux no trabalho", "Home lab com atualizações, backup e estabilidade", "Base de redes: TCP/IP, DNS, DHCP, VLANs e VPN"] },
    { id: "monitor", group: "ops", title: "Monitor", desc: "Saber que algo quebrou antes do usuário.",
      tools: [["prometheus", "Prometheus"], ["grafana", "Grafana"], ["elasticsearch", "Elastic"]],
      used: ["Monitoramento de servidores e serviços no trabalho", "Prometheus + Node Exporter + Grafana no Raspberry Pi", "Latência p95, taxa de erro e temperatura em dashboards"] },
    { id: "secure", group: "sec", title: "Secure", desc: "Segurança em todas as etapas — onde quero me especializar.",
      tools: [["docker", "Trivy"], ["nginx", "Headers HTTP"], ["linux", "Firewall"]],
      chips: ["Trivy", "CSP e HSTS", "Firewall", "VPN", "Nmap", "Wireshark", "tcpdump", "PCI DSS (estudando)"],
      used: ["Scan de vulnerabilidades com Trivy antes de publicar imagens", "Headers de segurança e Content-Security-Policy neste site", "Segredos e tfstate fora do Git nos projetos de IaC"] },
  ];
  const GROUPS = { dev: "Dev", ops: "Ops", sec: "Sec" };
  const phaseTabs = $("#phaseTabs");
  const phasePanel = $("#phasePanel");

  function selectPhase(id, focus) {
    const p = PHASES.find((x) => x.id === id);
    if (!p) return;
    $$(".phase", phaseTabs).forEach((t) => {
      const on = t.dataset.id === id;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      if (on && focus) t.focus();
    });
    const n = PHASES.indexOf(p) + 1;
    phasePanel.innerHTML = `
      <p class="phases__step">${String(n).padStart(2, "0")} / ${String(PHASES.length).padStart(2, "0")} · ${esc(GROUPS[p.group])}</p>
      <h3>${esc(p.title)}</h3>
      <p class="phases__desc">${esc(p.desc)}</p>
      <div class="phases__cols">
        <div>
          <h4>// ferramentas</h4>
          ${p.chips
            ? `<ul class="chips">${p.chips.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>`
            : `<ul class="phases__tools">${p.tools.map(([i, nm]) => `<li>${icon(i, nm)}<span>${esc(nm)}</span></li>`).join("")}</ul>`}
        </div>
        <div>
          <h4>// onde já usei</h4>
          <ul class="phases__used">${p.used.map((u) => `<li>${esc(u)}</li>`).join("")}</ul>
        </div>
      </div>`;
  }

  if (phaseTabs) {
    let html = "";
    let last = "";
    PHASES.forEach((p, i) => {
      if (p.group !== last) { html += `<span class="phases__group" aria-hidden="true">${esc(GROUPS[p.group])}</span>`; last = p.group; }
      html += `<button class="phase" type="button" role="tab" data-id="${p.id}" aria-controls="phasePanel"><span class="phase__n">${String(i + 1).padStart(2, "0")}</span>${esc(p.title)}</button>`;
    });
    phaseTabs.innerHTML = html;
    phaseTabs.addEventListener("click", (e) => { const b = e.target.closest(".phase"); if (b) selectPhase(b.dataset.id); });
    phaseTabs.addEventListener("keydown", (e) => {
      if (!["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft"].includes(e.key)) return;
      const ids = PHASES.map((p) => p.id);
      const cur = ids.indexOf($(".phase.is-active", phaseTabs).dataset.id);
      const step = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1;
      selectPhase(ids[(cur + step + ids.length) % ids.length], true);
      e.preventDefault();
    });
    selectPhase("deploy");
  }

  /* ---------- Projetos (assets/data/projects.json → cards; cases em projects/<slug>.html) ---------- */
  const PAGE = 3;
  const projGrid = $("#projGrid");
  const projMore = $("#projMore");
  let projects = [];
  let shown = PAGE * 2;

  function renderProjects() {
    projGrid.innerHTML = projects.slice(0, shown).map((p, n) => `
      <article class="pcard${p.featured ? " pcard--featured" : ""}">
        <a class="pcard__link" href="projects/${esc(p.slug)}.html">
          <div class="pcard__cover">
            <span class="pcard__unit">Unit ${String(n + 1).padStart(2, "0")}</span>
            <span class="pcard__kind">${esc(p.cat)}</span>
            <span class="pcard__mark" aria-hidden="true">${esc(p.mark)}</span>
            <ol class="flow" aria-label="Arquitetura">${p.arch.slice(0, 4).map((x, i) => `<li class="flow__node${i === 1 ? " flow__node--hl" : ""}">${esc(x)}</li>`).join("")}</ol>
          </div>
          <div class="pcard__body">
            <h3>${esc(p.title)}</h3>
            <p class="pcard__sum">${esc(p.summary)}</p>
            <div class="pcard__foot">
              <span class="pcard__icons">${p.icons.slice(0, 4).map(([i, nm]) => icon(i, nm)).join("")}</span>
              <span class="pcard__cta">Ler case →</span>
            </div>
          </div>
        </a>
      </article>`).join("");
    projMore.hidden = projects.length <= shown;
  }

  if (projGrid) {
    projMore.addEventListener("click", () => { shown += PAGE; renderProjects(); });
    fetch("assets/data/projects.json")
      .then((r) => (r.ok ? r.json() : []))
      .then((data) => { projects = Array.isArray(data) ? data : []; renderProjects(); })
      .catch(() => { projGrid.innerHTML = `<p class="muted">Não foi possível carregar os projetos agora.</p>`; });
  }

  /* ---------- Progresso da graduação ---------- */
  const bar = $(".degree__bar");
  if (bar) {
    const toDate = (s) => new Date(`${s}-01T00:00:00`);
    const start = toDate(bar.dataset.start);
    const end = toDate(bar.dataset.end);
    const pct = Math.min(100, Math.max(0, ((Date.now() - start) / (end - start)) * 100));
    $(".degree__fill", bar).style.width = `${Math.max(pct, 2)}%`;
    $("#degreePct").textContent = `${Math.round(pct)}% concluído`;
  }

  /* ---------- Publicações do LinkedIn (assets/data/posts.json) ---------- */
  const feed = $("#feed");
  const LINKEDIN = "https://www.linkedin.com/in/pdanilodev/recent-activity/all/";
  const relDate = (iso) => {
    const d = new Date(`${iso}T12:00:00`);
    if (Number.isNaN(d.getTime())) return "";
    const days = Math.round((Date.now() - d.getTime()) / 86400000);
    if (days <= 0) return "hoje";
    if (days === 1) return "ontem";
    if (days < 7) return `há ${days} dias`;
    if (days < 30) return `há ${Math.round(days / 7)} sem.`;
    return d.toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" });
  };
  const safeUrl = (u) => (/^https:\/\//.test(u) ? u : LINKEDIN);
  const safeImg = (u) => (u && (/^assets\//.test(u) || /^https:\/\//.test(u)) ? u : "");

  function renderFeed(posts) {
    feed.setAttribute("aria-busy", "false");
    if (!posts.length) {
      feed.innerHTML = `<li class="post post--empty">
        <svg class="ic"><use href="#i-news"/></svg>
        <p><b>Novas publicações em breve.</b><br/>Enquanto isso, me acompanhe direto no LinkedIn.</p>
        <a class="btn btn--accent btn--sm" href="${LINKEDIN}" target="_blank" rel="noopener">Abrir LinkedIn</a></li>`;
      return;
    }
    feed.innerHTML = posts
      .slice()
      .sort((a, b) => String(b.date).localeCompare(String(a.date)))
      .slice(0, 6)
      .map((p) => {
        const img = safeImg(p.image);
        return `<li class="post">
          <a class="post__link" href="${esc(safeUrl(p.url))}" target="_blank" rel="noopener">
            <div class="post__head">
              <img class="post__avatar" src="assets/img/avatar.webp" alt="" width="40" height="40" loading="lazy"/>
              <div class="post__who"><b>Pablo Danilo</b><span>DevOps Engineer</span>
                <time datetime="${esc(p.date)}">${esc(relDate(p.date))}</time></div>
              <svg class="ic post__brand" aria-hidden="true"><use href="#i-linkedin"/></svg>
            </div>
            <p class="post__text">${esc(p.text)}</p>
            ${img ? `<img class="post__img" src="${esc(img)}" alt="" loading="lazy"/>` : ""}
            <span class="post__more">ver post completo →</span>
          </a></li>`;
      }).join("");
  }

  if (feed) {
    fetch("assets/data/posts.json", { cache: "no-cache" })
      .then((r) => (r.ok ? r.json() : []))
      .then((data) => renderFeed(Array.isArray(data) ? data : []))
      .catch(() => renderFeed([]));
  }

  /* ---------- Header: estado ao rolar + barra de progresso ---------- */
  const header = $("#header");
  const progress = $("#progress");
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 8);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${max > 0 ? (y / max) * 100 : 0}%`;
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Menu mobile ---------- */
  const menuBtn = $("#menuToggle");
  const setMenu = (open) => {
    header.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  };
  if (menuBtn) {
    menuBtn.addEventListener("click", () => setMenu(!header.classList.contains("is-open")));
    $$(".nav__link").forEach((a) => a.addEventListener("click", () => setMenu(false)));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
  }

  /* ---------- Nav: seção ativa ---------- */
  const links = $$(".nav__link");
  links.forEach((a) => { a.dataset.label = a.textContent.trim(); });
  const setActive = (id) => {
    links.forEach((a) => {
      const on = a.dataset.section === id;
      a.classList.toggle("is-active", on);
      if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
  };
  const sections = links.map((a) => document.getElementById(a.dataset.section)).filter(Boolean);
  const heroSec = document.getElementById("inicio");
  if (heroSec) sections.unshift(heroSec);
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => spy.observe(s));

  /* ---------- Reveal ao rolar ---------- */
  const revealEls = $$(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-in"));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const siblings = [...e.target.parentElement.children].filter((n) => n.classList.contains("reveal"));
        const idx = Math.max(0, siblings.indexOf(e.target));
        e.target.style.transitionDelay = `${Math.min(idx, 6) * 70}ms`;
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach((el) => io.observe(el));
  }

  $("#year").textContent = new Date().getFullYear();

  /* ---------- Copiar e-mail ---------- */
  const copied = $("#copied");
  $("#copyEmail").addEventListener("click", async () => {
    const email = "pdanilodev@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      copied.textContent = "copiado!";
    } catch {
      copied.textContent = email;
    }
    setTimeout(() => { copied.textContent = ""; }, 2200);
  });

  /* ---------- Formulário → mailto ---------- */
  const form = $("#contactForm");
  const formError = $("#formError");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = form.elements;
    const name = f["name"].value.trim();
    const email = f["email"].value.trim();
    const msg = f["message"].value.trim();
    if (!name || !email || !msg) { formError.textContent = "Preencha nome, e-mail e mensagem."; return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { formError.textContent = "Esse e-mail não parece válido."; return; }
    formError.textContent = "";
    const subject = encodeURIComponent(`Contato pelo portfólio — ${name}`);
    const body = encodeURIComponent(`${msg}\n\n—\n${name}\n${email}`);
    window.location.href = `mailto:pdanilodev@gmail.com?subject=${subject}&body=${body}`;
  });
})();

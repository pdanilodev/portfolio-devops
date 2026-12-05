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

  /* ---------- Boot screen (uma vez por sessão) ---------- */
  const boot = $("#boot");
  const bootLog = $("#bootLog");
  const bootBar = $("#bootBar");
  const BOOT_LINES = [
    ["$ ssh pablo@portfolio", ""],
    ["provisionando infraestrutura", "ok"],
    ["subindo containers (3/3)", "ok"],
    ["aplicando manifests k8s", "ok"],
    ["health check /status 200", "ok"],
    ["deploy concluído — bem-vindo!", ""],
  ];

  function finishBoot() {
    boot.classList.add("is-done");
    store.sset("pd-booted", "1");
    document.dispatchEvent(new Event("pd:ready"));
  }

  if (reduceMotion || store.sget("pd-booted")) {
    root.classList.add("no-boot");
    requestAnimationFrame(() => document.dispatchEvent(new Event("pd:ready")));
  } else {
    let i = 0;
    const step = () => {
      if (i >= BOOT_LINES.length) { setTimeout(finishBoot, 280); return; }
      const [text, status] = BOOT_LINES[i];
      const line = document.createElement("div");
      line.innerHTML = status
        ? `<span class="dim">›</span> ${text} <span class="dim">${".".repeat(Math.max(2, 34 - text.length))}</span> <span class="ok">[ OK ]</span>`
        : `<span class="${i === 0 ? "dim" : "ok"}">${text}</span>`;
      bootLog.appendChild(line);
      i += 1;
      bootBar.style.width = `${(i / BOOT_LINES.length) * 100}%`;
      setTimeout(step, i === 1 ? 260 : 170);
    };
    setTimeout(step, 150);
    boot.addEventListener("click", finishBoot, { once: true });
  }

  /* ---------- Tema ---------- */
  const themeBtn = $("#themeToggle");
  themeBtn.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    store.set("pd-theme", next);
  });

  /* ---------- Saudação por horário ---------- */
  const h = new Date().getHours();
  $("#greeting").textContent = h < 5 ? "Boa madrugada" : h < 12 ? "Bom dia" : h < 18 ? "Boa tarde" : "Boa noite";
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Prompt digitando ---------- */
  const typedEl = $("#typed");
  const COMMANDS = ["whoami", "kubectl get pods", "docker compose up -d", "systemctl status nginx", "cat pablo.yaml"];
  if (!reduceMotion) {
    let c = 0;
    const type = async () => {
      const word = COMMANDS[c % COMMANDS.length];
      for (let k = typedEl.textContent.length; k >= 0; k--) { typedEl.textContent = typedEl.textContent.slice(0, k); await wait(35); }
      for (let k = 1; k <= word.length; k++) { typedEl.textContent = word.slice(0, k); await wait(70); }
      c += 1;
      setTimeout(type, 2600);
    };
    document.addEventListener("pd:ready", () => setTimeout(type, 2400), { once: true });
  }
  function wait(ms) { return new Promise((r) => setTimeout(r, ms)); }

  /* ---------- Marquee de ferramentas ---------- */
  const TOOLS = [
    ["amazonwebservices", "AWS"],
    ["docker", "Docker"],
    ["kubernetes", "Kubernetes"],
    ["linux", "Linux"],
    ["githubactions", "GitHub Actions"],
    ["jenkins", "Jenkins"],
    ["azure", "Azure"],
    ["python", "Python"],
    ["bash", "Bash"],
    ["raspberrypi", "Raspberry Pi"],
    ["grafana", "Grafana"],
    ["vercel", "Vercel"],
    ["elasticsearch", "Elastic"],
    ["git", "Git"],
    ["nginx", "Nginx"],
    ["yaml", "YAML"],
    ["java", "Java"],
    ["react", "React"],
    ["nextjs", "Next.js"],
    ["nodejs", "Node.js"],
    ["dotnetcore", "ASP.NET"],
    ["figma", "Figma"],
  ];
  const track = $("#marquee");
  const tiles = TOOLS.map(([icon, name]) => `<div class="tool"><span class="ti" style="-webkit-mask-image:url(assets/icons/${icon}.svg);mask-image:url(assets/icons/${icon}.svg)"></span><span>${name}</span></div>`).join("");
  track.innerHTML = tiles + tiles; // duplicado para loop contínuo

  /* ---------- Utilidades ---------- */
  const esc = (s) => String(s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  const icon = (name, label) => `<span class="ti" role="img" aria-label="${esc(label || name)}" style="-webkit-mask-image:url(assets/icons/${name}.svg);mask-image:url(assets/icons/${name}.svg)"></span>`;
  const SVG_NS = "http://www.w3.org/2000/svg";

  /* ---------- Ciclo DevOps ---------- */
  const PHASES = [
    { id: "release", label: "release", side: "ops", title: "Release", desc: "Empacotar e versionar o que vai para produção.",
      tools: [["githubactions", "GitHub Actions"], ["jenkins", "Jenkins"], ["github", "GHCR"]],
      used: ["Imagem Docker multi-arch publicada no GHCR a cada push deste portfólio", "Jenkins no currículo de ferramentas de CI/CD"] },
    { id: "deploy", label: "deploy", side: "ops", title: "Deploy", desc: "Colocar a aplicação no ar, de forma repetível.",
      tools: [["amazonwebservices", "AWS"], ["kubernetes", "Kubernetes"], ["vercel", "Vercel"], ["azure", "Azure"]],
      used: ["Aplicação em produção numa instância EC2", "Cluster Kubernetes com Deployments e Services", "Este site com deploy contínuo na Vercel"] },
    { id: "operate", label: "operate", side: "ops", title: "Operate", desc: "Manter servidores, redes e serviços de pé.",
      tools: [["linux", "Linux"], ["raspberrypi", "Raspberry Pi"], ["nginx", "Nginx"], ["bash", "Bash"]],
      used: ["Home server com atualizações, backup e estabilidade", "Suporte de infraestrutura no estágio na Prefeitura", "Base de redes: TCP/IP, DNS, DHCP, VLANs e VPN"] },
    { id: "monitor", label: "monitor", side: "ops", title: "Monitor", desc: "Saber que algo quebrou antes do usuário.",
      tools: [["grafana", "Grafana"],
    ["vercel", "Vercel"],
    ["elasticsearch", "Elastic"], ["elasticsearch", "Elastic"], ["kibana", "Kibana"]],
      used: ["Acompanhamento de disponibilidade e desempenho do servidor na EC2", "Health checks (/healthz) no container deste site", "Estudando: Grafana e Elastic/Kibana"] },
    { id: "plan", label: "plan", side: "dev", title: "Plan", desc: "Organizar o trabalho e documentar processos.",
      tools: [["git", "Git"], ["github", "GitHub"], ["figma", "Figma"]],
      used: ["Documentação e padronização de rotinas técnicas no estágio", "Prototipação em Figma (certificação UX/UI · Rocketseat)"] },
    { id: "code", label: "code", side: "dev", title: "Code", desc: "Automatizar tarefas e descrever infraestrutura como código.",
      tools: [["python", "Python"], ["bash", "Bash"], ["yaml", "YAML"], ["java", "Java"]],
      used: ["Automação com Python e Bash/Zsh", "Manifests YAML para Kubernetes e pipelines", "Curso Python para DevOps (Udemy)"] },
    { id: "build", label: "build", side: "dev", title: "Build", desc: "Transformar código em artefatos que rodam em qualquer lugar.",
      tools: [["docker", "Docker"], ["nodejs", "Node.js"], ["dotnetcore", "ASP.NET Core"]],
      used: ["Imagens Docker e Docker Compose (curso Rocketseat)", "Dockerfile deste site com Nginx Alpine", "APIs REST com Node.js e ASP.NET Core"] },
    { id: "test", label: "test", side: "dev", title: "Test", desc: "Garantir que nada quebrado chega em produção.",
      tools: [["githubactions", "GitHub Actions"], ["docker", "Docker"]],
      used: ["CI deste site: html-validate, stylelint e eslint", "Smoke test do container: /healthz, página inicial e 404"] },
  ];
  const SEC = { id: "sec", label: "sec", title: "Security (DevSecOps)", desc: "Segurança em todas as etapas — onde quero me especializar.",
    tools: [["linux", "Firewall"], ["nginx", "Headers HTTP"]],
    chips: ["Firewall", "VPN", "Nmap", "Wireshark", "tcpdump", "CSP", "PCI DSS (estudando)"],
    used: ["Ferramentas de análise de rede: Wireshark, tcpdump e Nmap", "Headers de segurança e Content-Security-Policy neste site", "Estudando compliance de TI e PCI DSS"] };
  const ALL_PHASES = [...PHASES, SEC];

  const loopNodes = $("#loopNodes");
  const loopPath = $("#loopPath");
  const loopTabs = $("#loopTabs");
  const loopPanel = $("#loopPanel");

  function renderPanel(p) {
    const chips = p.chips ? `<ul class="chips">${p.chips.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>` : "";
    loopPanel.innerHTML = `
      <p class="loop__phase">fase: <b>${esc(p.label)}</b></p>
      <h3>${esc(p.title)}</h3>
      <p class="loop__desc">${esc(p.desc)}</p>
      ${p.chips ? chips : `<ul class="loop__tools">${p.tools.map(([i, n]) => `<li>${icon(i, n)}<span>${esc(n)}</span></li>`).join("")}</ul>`}
      <h4>// onde já usei</h4>
      <ul class="loop__used">${p.used.map((u) => `<li>${esc(u)}</li>`).join("")}</ul>`;
  }

  function selectPhase(id, focus) {
    const p = ALL_PHASES.find((x) => x.id === id);
    if (!p) return;
    $$(".loop__node", loopNodes).forEach((n) => n.classList.toggle("is-active", n.dataset.id === id));
    $$(".loop__tab", loopTabs).forEach((t) => {
      const on = t.dataset.id === id;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      if (on && focus) t.focus();
    });
    renderPanel(p);
  }

  if (loopPath) {
    const len = loopPath.getTotalLength();
    const nodeSvg = (p, x, y, w) => {
      const g = document.createElementNS(SVG_NS, "g");
      g.setAttribute("class", `loop__node loop__node--${p.side || "sec"}`);
      g.dataset.id = p.id;
      g.innerHTML = `<rect x="${x - w / 2}" y="${y - 14}" width="${w}" height="28"/><text x="${x}" y="${y + 5}">${esc(p.label)}</text>`;
      g.addEventListener("click", () => selectPhase(p.id));
      return g;
    };
    PHASES.forEach((p, i) => {
      const pt = loopPath.getPointAtLength(((i + 0.5) / PHASES.length) * len);
      loopNodes.appendChild(nodeSvg(p, pt.x, pt.y, 86));
    });
    loopNodes.appendChild(nodeSvg(SEC, 320, 150, 54));

    loopTabs.innerHTML = ALL_PHASES.map((p) =>
      `<button class="loop__tab" type="button" role="tab" data-id="${p.id}" aria-controls="loopPanel">${esc(p.label)}</button>`).join("");
    loopTabs.addEventListener("click", (e) => { const b = e.target.closest(".loop__tab"); if (b) selectPhase(b.dataset.id); });
    loopTabs.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const ids = ALL_PHASES.map((p) => p.id);
      const cur = ids.indexOf($(".loop__tab.is-active", loopTabs).dataset.id);
      const next = (cur + (e.key === "ArrowRight" ? 1 : -1) + ids.length) % ids.length;
      selectPhase(ids[next], true);
      e.preventDefault();
    });
    selectPhase("deploy");
  }

  /* ---------- Projetos ---------- */
  const CATS = [["all", "Todos"], ["cloud", "Cloud"], ["containers", "Containers"], ["infra", "Infra"], ["cicd", "CI/CD"]];
  const PROJECTS = [
    {
      id: "aws", cat: "cloud", mark: "EC2", file: "aws-ec2.md",
      title: "Deploy & monitoramento na AWS EC2",
      problem: "Hospedar uma aplicação em produção na nuvem, com o servidor sob meu controle.",
      arch: ["usuário", "internet", "security group", "EC2 · linux", "app"],
      icons: [["amazonwebservices", "AWS"], ["linux", "Linux"], ["docker", "Docker"]],
      stack: ["AWS EC2", "Linux", "Docker", "Monitoramento"],
      did: [
        "Provisionei e configurei uma instância EC2 na AWS para hospedar a aplicação em produção.",
        "Fiz o deploy da aplicação em ambiente Linux.",
        "Acompanhei disponibilidade e desempenho do servidor.",
      ],
      next: ["Provisionar a instância com infraestrutura como código", "Centralizar métricas e alertas no Grafana"],
      code: "$ ssh ubuntu@<ip-da-instancia>\n$ docker compose up -d\n$ curl -I http://localhost   # HTTP/1.1 200 OK",
    },
    {
      id: "k8s", cat: "containers", mark: "K8s", file: "k8s-deploy.md",
      title: "Deploy em Kubernetes",
      problem: "Orquestrar uma aplicação containerizada de forma declarativa e escalável.",
      arch: ["kubectl apply", "deployment", "replicaset", "pods ×N", "service"],
      icons: [["kubernetes", "Kubernetes"], ["docker", "Docker"], ["yaml", "YAML"]],
      stack: ["Kubernetes", "Docker", "YAML", "Linux"],
      did: [
        "Implantei uma aplicação containerizada num cluster Kubernetes usando arquivos de manifesto.",
        "Configurei Deployments e Services para orquestração.",
        "Trabalhei a escalabilidade e a exposição da aplicação no cluster.",
      ],
      next: ["Adicionar Ingress e probes de saúde", "Escalar automaticamente com HPA"],
      code: "$ kubectl apply -f k8s/\ndeployment.apps/app created\nservice/app created\n$ kubectl get pods\napp-…   1/1   Running",
    },
    {
      id: "pi", cat: "infra", mark: "Pi 4", file: "home-lab.md",
      title: "Home Server em Raspberry Pi 4",
      problem: "Ter um ambiente próprio para hospedar e operar aplicações, do sistema operacional aos containers.",
      arch: ["rede local", "raspberry pi 4", "linux + casaos", "docker", "apps"],
      icons: [["raspberrypi", "Raspberry Pi"], ["linux", "Linux"], ["docker", "Docker"]],
      stack: ["Linux", "CasaOS", "Docker", "Administração de servidores"],
      did: [
        "Configurei um servidor doméstico em Raspberry Pi 4 rodando Linux.",
        "Faço deploy e manutenção de aplicações containerizadas.",
        "Sou responsável por atualizações, backup e estabilidade do ambiente.",
      ],
      next: ["Painel de monitoramento com Grafana", "Backups automatizados com rotação"],
      code: "$ docker ps --format '{{.Names}}\\t{{.Status}}'\ncasaos   Up\napp      Up",
    },
    {
      id: "site", cat: "cicd", mark: "CI/CD", file: "portfolio.md", featured: true,
      title: "Este portfólio como produto",
      problem: "Um site pessoal tratado como serviço em produção: testado, versionado e com deploy automático.",
      arch: ["git push", "actions: lint", "docker build", "smoke test", "vercel + ghcr"],
      icons: [["githubactions", "GitHub Actions"], ["docker", "Docker"], ["vercel", "Vercel"], ["nginx", "Nginx"]],
      stack: ["GitHub Actions", "Docker", "Nginx", "Vercel", "Kubernetes", "HTML/CSS/JS"],
      did: [
        "Front-end em HTML, CSS e JS puros, acessível e com tema claro/escuro.",
        "CI no GitHub Actions: lint de HTML, CSS e JS, build da imagem e smoke test do container.",
        "Deploy contínuo na Vercel e imagem multi-arch (amd64/arm64) publicada no GHCR.",
        "Nginx com headers de segurança e CSP; manifest Kubernetes com probes.",
      ],
      next: ["Rodar a imagem no home server com k3s", "Atualizar as publicações do LinkedIn por workflow"],
      code: "$ git push origin main\n→ ci: lint ✓  docker build ✓  smoke test ✓\n→ vercel: production ✓\n$ docker run -p 8080:80 ghcr.io/pdanilodev/portfolio",
      links: [["Repositório", "https://github.com/pdanilodev/portfolio-devops"]],
    },
  ];

  const projGrid = $("#projGrid");
  const projFilters = $("#projFilters");
  if (projGrid) {
    projFilters.innerHTML = CATS.map(([id, name], i) =>
      `<button class="filter${i === 0 ? " is-active" : ""}" type="button" data-cat="${id}" aria-pressed="${i === 0}">${esc(name)}</button>`).join("");
    projGrid.innerHTML = PROJECTS.map((p) => `
      <article class="project${p.featured ? " project--self" : ""} reveal" data-cat="${p.cat}">
        <div class="project__cover">
          <span class="project__mark" aria-hidden="true">${esc(p.mark)}</span>
          <ol class="flow" aria-label="Arquitetura">${p.arch.map((n, i) => `<li class="flow__node${i === Math.floor(p.arch.length / 2) ? " flow__node--hl" : ""}">${esc(n)}</li>`).join("")}</ol>
          <ul class="project__icons">${p.icons.map(([i, n]) => `<li title="${esc(n)}">${icon(i, n)}</li>`).join("")}</ul>
        </div>
        <div class="project__body">
          <p class="project__cat">${esc(CATS.find((c) => c[0] === p.cat)[1])}</p>
          <h3>${esc(p.title)}</h3>
          <p class="project__problem">${esc(p.problem)}</p>
          <ul class="chips">${p.stack.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
          <div class="project__actions">
            <button class="btn btn--primary btn--sm" type="button" data-open="${p.id}">Ver case <svg class="ic"><use href="#i-arrow"/></svg></button>
            ${(p.links || []).map(([t, u]) => `<a class="btn btn--ghost btn--sm" href="${esc(u)}" target="_blank" rel="noopener"><svg class="ic"><use href="#i-github"/></svg> ${esc(t)}</a>`).join("")}
          </div>
        </div>
      </article>`).join("");

    projFilters.addEventListener("click", (e) => {
      const b = e.target.closest(".filter");
      if (!b) return;
      $$(".filter", projFilters).forEach((f) => { const on = f === b; f.classList.toggle("is-active", on); f.setAttribute("aria-pressed", on); });
      $$(".project", projGrid).forEach((card) => {
        card.hidden = !(b.dataset.cat === "all" || card.dataset.cat === b.dataset.cat);
      });
    });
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
        <a class="btn btn--primary btn--sm" href="${LINKEDIN}" target="_blank" rel="noopener">Abrir LinkedIn</a></li>`;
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
              <div class="post__who"><b>Pablo Danilo</b><span>DevOps & Cloud · Ciência da Computação</span>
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
    document.addEventListener("pd:ready", () => revealEls.forEach((el) => io.observe(el)), { once: true });
  }

  /* ---------- Modal de projetos ---------- */
  const modal = $("#modal");
  const modalBody = $("#modalBody");
  let lastFocus = null;

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-open]");
    if (!btn) return;
    const p = PROJECTS.find((x) => x.id === btn.dataset.open);
    if (!p) return;
    lastFocus = btn;
    $("#modalFile").textContent = p.file;
    modalBody.innerHTML = `
      <h3 id="modalTitle">${esc(p.title)}</h3>
      <p class="modal__tag">${p.stack.map(esc).join(" · ")}</p>
      <h4>// problema</h4>
      <p>${esc(p.problem)}</p>
      <h4>// arquitetura</h4>
      <ol class="flow flow--modal">${p.arch.map((n) => `<li class="flow__node">${esc(n)}</li>`).join("")}</ol>
      <h4>// o que eu fiz</h4>
      <ul>${p.did.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>
      <h4>// próximos passos</h4>
      <ul>${p.next.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>
      <h4>// terminal</h4>
      <pre><code>${esc(p.code)}</code></pre>
      ${(p.links || []).length ? `<div class="modal__links">${p.links.map(([t, u]) => `<a class="btn btn--ghost btn--sm" href="${esc(u)}" target="_blank" rel="noopener"><svg class="ic"><use href="#i-github"/></svg> ${esc(t)}</a>`).join("")}</div>` : ""}`;
    if (typeof modal.showModal === "function") modal.showModal(); else modal.setAttribute("open", "");
  });

  const closeModal = () => { if (modal.close) modal.close(); else modal.removeAttribute("open"); };
  $("#modalClose").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  modal.addEventListener("close", () => lastFocus && lastFocus.focus());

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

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
  const PROJECTS = {
    aws: {
      file: "aws-ec2.md",
      title: "Deploy & monitoramento na AWS",
      tag: "AWS EC2 · Linux · Docker · Monitoramento",
      summary: "Coloquei uma aplicação em produção na nuvem, cuidando de toda a parte de infraestrutura: da criação da instância ao acompanhamento do servidor rodando.",
      did: [
        "Provisionamento e configuração de uma instância EC2 na AWS para hospedar a aplicação em produção.",
        "Deploy da aplicação em ambiente Linux.",
        "Acompanhamento de disponibilidade e desempenho do servidor.",
      ],
      learned: ["Security Groups e acesso SSH", "Administração de servidor Linux", "Monitoramento de recursos"],
      code: "$ ssh -i key.pem ubuntu@ec2-xx-xx.compute.amazonaws.com\n$ docker compose up -d\n$ curl -I http://localhost  # HTTP/1.1 200 OK",
    },
    pi: {
      file: "home-server.md",
      title: "Home Server em Raspberry Pi 4",
      tag: "Linux · CasaOS · Docker · Administração de servidores",
      summary: "Montei meu próprio servidor doméstico num Raspberry Pi 4 rodando Linux, usado como ambiente pessoal para hospedar aplicações.",
      did: [
        "Configuração do servidor doméstico com Linux e CasaOS.",
        "Deploy e manutenção de aplicações containerizadas.",
        "Responsável por atualizações, backup e estabilidade do ambiente.",
      ],
      learned: ["Operação 24/7 de verdade", "Rotina de backup", "Gestão de containers"],
      code: "$ docker ps --format '{{.Names}}\\t{{.Status}}'\napp        Up 12 days\ncasaos     Up 12 days",
    },
    k8s: {
      file: "k8s-deploy.md",
      title: "Deploy em Kubernetes",
      tag: "Kubernetes · Docker · YAML · Linux",
      summary: "Implantei uma aplicação containerizada num cluster Kubernetes, gerenciando os recursos com arquivos de manifesto.",
      did: [
        "Implantação da aplicação usando manifests YAML.",
        "Configuração de Deployments e Services para orquestração.",
        "Escalabilidade e exposição da aplicação no cluster.",
      ],
      learned: ["Deployments & ReplicaSets", "Services e exposição", "Manifests declarativos"],
      code: "$ kubectl apply -f k8s/\ndeployment.apps/app created\nservice/app-svc created\n$ kubectl get pods\napp-7d9f…   1/1   Running",
    },
    site: {
      file: "portfolio.md",
      title: "Este portfólio",
      tag: "HTML · CSS · JS · GitHub Actions · Docker · Nginx",
      summary: "Este site também é um projeto DevOps: código aberto, sem frameworks, com pipeline de integração e deploy automáticos.",
      did: [
        "Front-end feito à mão em HTML, CSS e JavaScript puros, com tema claro/escuro e acessibilidade.",
        "Pipeline no GitHub Actions que valida o código e testa o container; deploy contínuo na Vercel a cada push.",
        "Dockerfile com Nginx para rodar o mesmo site no meu Raspberry Pi.",
      ],
      learned: ["CI/CD com GitHub Actions", "Imagens Docker enxutas", "Performance e acessibilidade"],
      code: "$ git push origin main\n→ lint ✓  build ✓  deploy ✓\n$ docker run -p 8080:80 pdanilodev/portfolio",
    },
  };

  const modal = $("#modal");
  const modalBody = $("#modalBody");
  const esc = (s) => s.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  let lastFocus = null;

  $$("[data-open]").forEach((btn) => btn.addEventListener("click", () => {
    const p = PROJECTS[btn.dataset.open];
    if (!p) return;
    lastFocus = btn;
    $("#modalFile").textContent = p.file;
    modalBody.innerHTML = `
      <h3 id="modalTitle">${esc(p.title)}</h3>
      <p class="modal__tag">${esc(p.tag)}</p>
      <p>${esc(p.summary)}</p>
      <h4>// o que eu fiz</h4>
      <ul>${p.did.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>
      <h4>// o que aprendi</h4>
      <ul class="chips">${p.learned.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>
      <h4>// terminal</h4>
      <pre><code>${esc(p.code)}</code></pre>`;
    if (typeof modal.showModal === "function") modal.showModal(); else modal.setAttribute("open", "");
  }));

  const closeModal = () => { modal.close ? modal.close() : modal.removeAttribute("open"); };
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

<div align="center">

<img src="assets/img/logo.svg" width="72" alt="Logo PD em pixel art" />

# pablo.dev

**Portfólio de Pablo Danilo: DevOps, Cloud & Segurança**

🌐 **[pdanilo.com](https://pdanilo.com)**

[![CI](https://github.com/pdanilodev/portfolio-devops/actions/workflows/ci.yml/badge.svg)](https://github.com/pdanilodev/portfolio-devops/actions/workflows/ci.yml)
[![Image](https://github.com/pdanilodev/portfolio-devops/actions/workflows/image.yml/badge.svg)](https://github.com/pdanilodev/portfolio-devops/actions/workflows/image.yml)
![Vercel](https://img.shields.io/badge/deploy-Vercel-000?logo=vercel)
![HTML](https://img.shields.io/badge/HTML-puro-1F4FFF)
![Docker](https://img.shields.io/badge/docker-amd64%20%7C%20arm64-1F4FFF?logo=docker&logoColor=white)
[![License: MIT](https://img.shields.io/badge/license-MIT-0A1A4A)](LICENSE)

<img src="assets/img/og.jpg" alt="Prévia do portfólio" width="760" />

</div>

---

## Sobre

Site pessoal feito à mão em **HTML, CSS e JavaScript puros**, com estética **pixel art** em azul e branco e textura granulada.
O próprio site é tratado como um projeto de infraestrutura: tem lint, build de container, smoke test e deploy automáticos a cada push.

## Destaques

- **Zero frameworks e zero dependências em runtime.** Fontes e ícones são servidos localmente, sem chamadas a terceiros.
- **Tema claro e escuro** com preferência salva, saudação por horário, tela de *boot* estilo terminal e animações que respeitam `prefers-reduced-motion`.
- **Acessível:** HTML semântico, *skip link*, foco visível, `dialog` nativo e navegação por teclado.
- **Pipeline de CI/CD** no GitHub Actions: lint de HTML/CSS/JS, build Docker com teste de fumaça, deploy contínuo na Vercel e publicação da imagem multi-arquitetura no GHCR.
- **Pronto para self-hosting:** imagem Nginx Alpine com cabeçalhos de segurança, gzip, cache e `/healthz`. Roda no Raspberry Pi (arm64) e no Kubernetes.

## Arquitetura do deploy

```text
git push main
   │
   ├─► CI ───────► lint (html-validate · stylelint · eslint)
   │                 └─► docker build ─► smoke test (/healthz, /, 404)
   │
   ├─► Vercel ───► preview em cada PR · produção na main (headers de segurança via vercel.json)
   │
   └─► Image ────► GHCR amd64 + arm64       ghcr.io/pdanilodev/portfolio
                        └─► Raspberry Pi / k3s (docker compose ou kubectl)
```

## Publicações do LinkedIn

A seção de posts lê `assets/data/posts.json`. Para adicionar um post sem mexer em código:

1. Vá em **Actions → Adicionar post do LinkedIn → Run workflow** (funciona no app do GitHub no celular).
2. Cole o link do post, o texto e, se quiser, a URL da imagem.
3. O workflow valida os dados, faz commit na `main` e a Vercel publica em seguida.

Pelo terminal: `node scripts/add-post.mjs --url <link> --date 2026-12-05 --text "..."`.

## Rodando localmente

```bash
# opção 1: servidor estático
npm run dev                  # http://localhost:8080

# opção 2: Docker (igual à produção)
docker compose up -d --build # http://localhost:8080

# opção 3: Kubernetes
kubectl apply -f deploy/k8s/portfolio.yaml
kubectl port-forward svc/portfolio 8080:80
```

### Qualidade

```bash
npm ci
npm run lint                 # html + css + js
```

## Estrutura

```text
.
├── index.html               # página única
├── 404.html                 # página de erro independente
├── assets/
│   ├── css/style.css        # tokens, temas, componentes, responsivo
│   ├── js/main.js           # interações (sem dependências)
│   ├── fonts/               # woff2 self-hosted
│   ├── icons/               # ícones de tecnologias (SVG)
│   ├── data/posts.json      # publicações do LinkedIn
│   └── img/                 # avatar, logo, posts e imagem de compartilhamento
├── deploy/
│   ├── nginx.conf           # cabeçalhos de segurança, cache, /healthz
│   └── k8s/portfolio.yaml   # Deployment + Service com probes
├── vercel.json             # build estático, headers e cache na Vercel
├── Dockerfile
├── docker-compose.yml
├── scripts/add-post.mjs     # adiciona posts ao feed
└── .github/workflows/       # ci.yml · image.yml · add-post.yml
```

## Contato

- **E-mail:** [pdanilodev@gmail.com](mailto:pdanilodev@gmail.com)
- **LinkedIn:** [linkedin.com/in/pdanilodev](https://www.linkedin.com/in/pdanilodev/)
- **GitHub:** [github.com/pdanilodev](https://github.com/pdanilodev)

## Licença

O código é distribuído sob a licença [MIT](LICENSE). Os textos pessoais e o avatar são de Pablo Danilo, com todos os direitos reservados. Créditos de fontes e ícones estão em [CREDITS.md](CREDITS.md).

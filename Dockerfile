# syntax=docker/dockerfile:1
# Imagem enxuta: só arquivos estáticos servidos pelo Nginx (multi-arch: amd64 e arm64/Raspberry Pi)
FROM nginx:1.31-alpine

LABEL org.opencontainers.image.title="pdanilodev-portfolio" \
      org.opencontainers.image.description="Portfólio de Pablo Danilo — DevOps & Cloud" \
      org.opencontainers.image.source="https://github.com/pdanilodev/portfolio-devops" \
      org.opencontainers.image.licenses="MIT"

COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY index.html 404.html favicon.svg robots.txt sitemap.xml /usr/share/nginx/html/
COPY assets /usr/share/nginx/html/assets
COPY projects /usr/share/nginx/html/projects

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1/healthz || exit 1

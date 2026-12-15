from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_CENTER
from reportlab.platypus import (BaseDocTemplate, Frame, PageTemplate, Paragraph, Spacer,
                                Table, TableStyle, KeepTogether, ListFlowable, ListItem)
from reportlab.platypus.flowables import HRFlowable

import pathlib
OUT = str(pathlib.Path(__file__).resolve().parents[2] / "assets/docs/Pablo-Danilo-DevOps-Engineer.pdf")
BLUE = colors.HexColor("#111111")
NAVY = colors.HexColor("#111111")
GREY = colors.HexColor("#555555")

base = dict(fontName="Helvetica", fontSize=10.5, leading=14, textColor=NAVY)
S = {
    "name": ParagraphStyle("name", fontName="Helvetica-Bold", fontSize=24, leading=28, alignment=TA_CENTER, textColor=NAVY),
    "role": ParagraphStyle("role", fontName="Helvetica", fontSize=12.5, leading=15, alignment=TA_CENTER, textColor=BLUE, spaceBefore=2),
    "contact": ParagraphStyle("contact", fontName="Helvetica", fontSize=9.5, leading=13, alignment=TA_CENTER, textColor=GREY, spaceBefore=3),
    "h": ParagraphStyle("h", fontName="Helvetica-Bold", fontSize=11.5, leading=14, textColor=NAVY, spaceBefore=11, spaceAfter=2),
    "p": ParagraphStyle("p", alignment=4, **base),
    "title": ParagraphStyle("title", fontName="Helvetica-Bold", fontSize=10.5, leading=14, textColor=NAVY),
    "date": ParagraphStyle("date", fontName="Helvetica-Oblique", fontSize=10, leading=14, textColor=GREY, alignment=2),
    "meta": ParagraphStyle("meta", fontName="Helvetica-Oblique", fontSize=9.5, leading=13, textColor=GREY),
    "li": ParagraphStyle("li", **base),
}

def link(url, text):
    return f'<link href="{url}" color="#111111">{text}</link>'

def section(title):
    return [Paragraph(title.upper(), S["h"]), HRFlowable(width="100%", thickness=0.8, color=NAVY, spaceBefore=0, spaceAfter=5)]

def head(left, right, split=72):
    if not right:
        return Paragraph(left, ParagraphStyle("t1", parent=S["title"], spaceAfter=1))
    t = Table([[Paragraph(left, S["title"]), Paragraph(right, S["date"])]], colWidths=[f"{split}%", f"{100 - split}%"])
    t.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP"), ("LEFTPADDING", (0, 0), (-1, -1), 0),
                           ("RIGHTPADDING", (0, 0), (-1, -1), 0), ("TOPPADDING", (0, 0), (-1, -1), 0),
                           ("BOTTOMPADDING", (0, 0), (-1, -1), 1)]))
    return t

LI = ParagraphStyle("li2", leftIndent=13, bulletIndent=2, spaceAfter=1.5, **base)

def bullets(items):
    out = [Paragraph(i, LI, bulletText="•") for i in items]
    out[0].style = ParagraphStyle("lif", parent=LI, spaceBefore=2)
    out.append(Spacer(1, 5))
    return out

def entry(left, right, items, meta=None):
    parts = [head(left, right)]
    if meta:
        parts.append(Paragraph(meta, S["meta"]))
    parts.extend(bullets(items))
    return KeepTogether(parts)

story = [
    Paragraph("PABLO DANILO", S["name"]),
    Paragraph("DevOps Engineer", S["role"]),
    Paragraph("Paulista, PE · (81) 98356-8756 · " + link("mailto:pdanilodev@gmail.com", "pdanilodev@gmail.com") + " · "
              + link("https://www.linkedin.com/in/pdanilodev/", "linkedin.com/in/pdanilodev") + " · "
              + link("https://github.com/pdanilodev", "github.com/pdanilodev") + " · "
              + link("https://pdanilo.com", "pdanilo.com"), S["contact"]),
    Spacer(1, 4),
]

story += section("Resumo profissional")
story += [
    Paragraph("DevOps Engineer na Central IT, atuando na sustentação da plataforma <b>Red Hat OpenShift</b>, "
              "na administração de servidores <b>Ubuntu Linux</b> e em ambiente <b>multi-cloud (Azure, AWS e GCP)</b>. "
              "Experiência prática com Kubernetes, Docker, Terraform, pipelines de CI/CD (GitHub Actions e Jenkins) "
              "e observabilidade com Prometheus e Grafana.", S["p"]),
    Spacer(1, 4),
    Paragraph("No estágio, implementei uma pipeline de CI/CD com Jenkins que aumentou em <b>80% a produtividade</b> "
              "de um projeto Java. Estudante de Ciência da Computação, com foco em <b>DevSecOps</b>: segurança "
              "integrada à pipeline, compliance de TI e PCI DSS.", S["p"]),
]

story += section("Experiência profissional")
story += [
    entry("DevOps Engineer — Central IT", "Dez 2026 – Atual", [
        "Atuo na sustentação da plataforma <b>Red Hat OpenShift</b>, monitorando a saúde do cluster e dos workloads em produção.",
        "Administro servidores <b>Ubuntu Linux</b> em data center, realizando configuração, atualizações e troubleshooting para manter a disponibilidade dos serviços.",
        "Monitoro servidores e serviços de forma proativa, identificando e tratando falhas antes que impactem os usuários.",
        "Atuo em ambiente <b>multi-cloud</b> com Microsoft Azure, AWS e Google Cloud (GCP).",
    ], meta="Responsabilidades principais"),
    entry("Estagiário de Tecnologia — Prefeitura do Paulista (SEDURTMA)", "Mai 2024 – Jan 2025", [
        "Criei uma pipeline de <b>CI/CD com Jenkins</b> para uma aplicação <b>Java</b>, acelerando as entregas e aumentando em <b>80% a produtividade</b> do projeto.",
        "Prestei suporte de infraestrutura de TI, realizando configuração, manutenção e resolução de problemas em equipamentos e laboratórios.",
        "Documentei e padronizei processos técnicos, garantindo a continuidade das rotinas da equipe.",
    ], meta="Responsabilidades principais"),
]

story += section("Projetos")
P = [
    ("Home Lab DevOps no Raspberry Pi 4", "Kubernetes, Docker, Prometheus, Grafana", "https://github.com/pdanilodev/raspberry-pi-observability", [
        "Cluster Kubernetes com 5 pods Nginx, monitorados em tempo real pelo Grafana.",
        "Stack de observabilidade em containers: API FastAPI expondo métricas, Prometheus (coleta a cada 5 s), Node Exporter e Grafana.",
        "Dashboards de requisições por segundo, taxa de erros 5xx, latência p95 e temperatura do hardware.",
    ]),
    ("API containerizada com CI/CD e DevSecOps", "GitHub Actions, Docker, Trivy", "https://github.com/pdanilodev/fastapi-docker-cicd", [
        "Pipeline em que cada etapa é um portão: testes com Pytest, lint com Ruff, build da imagem, scan de vulnerabilidades "
        "com Trivy e publicação no GitHub Container Registry (GHCR).",
    ]),
    ("Infraestrutura como código com Terraform e Floci", "Terraform, AWS, Docker Compose", "https://github.com/pdanilodev/flask-mysql-terraform-floci", [
        "VPC, subnet pública, Internet Gateway, rotas, Security Group e EC2 definidos em Terraform e validados localmente com o Floci (emulador da AWS).",
        "Aplicação Flask + MySQL com Docker Compose; tfstate, tfvars e segredos mantidos fora do Git.",
    ]),
    ("OpsDesk Lab no Red Hat OpenShift", "OpenShift, FastAPI, PostgreSQL, Redis", "https://github.com/pdanilodev/opsdesk-lab", [
        "Laboratório de operação com API, worker, fila Redis, Job de migração e CronJobs de SLA e backup.",
        "Métricas Prometheus, logs em JSON e injeção de falhas (latência, erros, CPU, memória, probes) para treinar resposta a incidentes.",
    ]),
    ("Portfólio pdanilo.com", "GitHub Actions, Docker, Nginx, Vercel", "https://github.com/pdanilodev/portfolio-devops", [
        "CI com lint e smoke test do container, imagem multi-arquitetura no GHCR, deploy contínuo na Vercel e headers de segurança (CSP e HSTS).",
    ]),
    ("Deploy e monitoramento na AWS EC2", "AWS, Linux, Docker", None, [
        "Provisionamento de instância EC2, deploy da aplicação em Linux e acompanhamento de disponibilidade e desempenho.",
    ]),
]
for name, tech, url, items in P:
    left = name + (f' · {link(url, "repositório")}' if url else "")
    story.append(entry(left, "", items, meta=tech))

story += section("Competências técnicas")
skills = [
    ("Cloud", "Microsoft Azure, AWS (EC2, VPC, Security Groups), Google Cloud (GCP), Vercel"),
    ("Containers e orquestração", "Red Hat OpenShift, Kubernetes, Docker, Docker Compose"),
    ("CI/CD e IaC", "GitHub Actions, Jenkins, Terraform, GHCR"),
    ("Observabilidade", "Prometheus, Grafana, Node Exporter; estudando Elastic/Kibana"),
    ("Sistemas e redes", "Ubuntu Linux, administração de servidores, Nginx, TCP/IP, DNS, DHCP, VLANs, VPN, Firewall"),
    ("Segurança", "Trivy, CSP e headers HTTP, Wireshark, Nmap, tcpdump; estudando PCI DSS"),
    ("Linguagens e scripts", "Python (FastAPI), Bash/Zsh, Java, YAML"),
    ("Desenvolvimento", "APIs REST, Node.js, ASP.NET Core, React, Next.js"),
]
for k, v in skills:
    story.append(Paragraph(f"<b>{k}:</b> {v}", ParagraphStyle("sk", spaceAfter=2, **base)))

story += section("Formação acadêmica")
story += [head("Bacharelado em Ciência da Computação — UniFBV", "Em andamento · 07/2026 – 07/2030", split=62), Spacer(1, 3),
          head("Ensino Médio — SESI Paulista", "02/2023 – 12/2025", split=62)]

story += section("Cursos e certificações")
story.extend(bullets([
    "Containers com Docker e Docker Compose — <i>Rocketseat</i>",
    "DevOps Culture Fundamentals — <i>Rocketseat</i>",
    "Python para DevOps — <i>Udemy</i>",
    "Introduction to Front-End Development — <i>Meta</i>",
]))

story += section("Idiomas")
story.append(Paragraph("<b>Português:</b> nativo  ·  <b>Inglês:</b> B2 (leitura técnica e comunicação profissional)", S["p"]))


def footer(c, doc):
    c.saveState()
    c.setFont("Helvetica", 8)
    c.setFillColor(GREY)
    c.drawRightString(A4[0] - 18 * mm, 10 * mm, f"Pablo Danilo · {doc.page}/2")
    c.restoreState()


import os
os.makedirs(os.path.dirname(OUT), exist_ok=True)
doc = BaseDocTemplate(OUT, pagesize=A4, leftMargin=18 * mm, rightMargin=18 * mm, topMargin=15 * mm, bottomMargin=16 * mm,
                      title="Pablo Danilo — DevOps Engineer", author="Pablo Danilo",
                      subject="Currículo", keywords="DevOps, OpenShift, Kubernetes, AWS, Azure, GCP, Terraform, CI/CD")
frame = Frame(doc.leftMargin, doc.bottomMargin, doc.width, doc.height, id="f", leftPadding=0, rightPadding=0, topPadding=0, bottomPadding=0)
doc.addPageTemplates([PageTemplate(id="p", frames=[frame], onPage=footer)])
doc.build(story)
print(OUT)

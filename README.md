# Currículo — Allan Leal da Luz

Currículo online bilíngue (PT/EN) publicado via GitHub Pages.

**Site:** https://allanlealluz.github.io/allan.github.io/

## Sobre

Página única, sem framework e sem build, construída com HTML, CSS e JavaScript puro. Reúne resumo profissional, destaques em números, estudos de caso dos principais projetos, experiência, formação, certificações, prêmios, competências e contato.

## Recursos

- **Bilíngue PT/EN** — botão no topo alterna todo o conteúdo e a preferência fica salva no navegador.
- **CV em PDF** — `cv-allan-pt.pdf` e `cv-allan-en.pdf` gerados a partir da própria página (layout de impressão).
- **Responsivo** — de celular a desktop, sem dependências.
- **Acessível** — navegação por teclado, `skip link`, contraste e respeito a `prefers-reduced-motion`.
- **Impressão limpa** — botão "Baixar CV (PDF)" entrega uma versão clara, paginada e legível.
- **SEO e dados estruturados** — canonical, Open Graph, Twitter Card e JSON-LD (schema.org `Person`) para mecanismos de busca e compartilhamento.

## Estrutura

```
index.html                  Conteúdo e estrutura da página
assets/css/style.css        Estilos da tela
assets/css/print.css        Estilos de impressão / PDF
assets/js/app.js            Alternância PT/EN e ano do rodapé
assets/pdf/cv-allan-pt.pdf  Currículo em português
assets/pdf/cv-allan-en.pdf  Currículo em inglês
```

Sem build e sem dependências: o GitHub Pages serve os arquivos como estão.

## Como atualizar

1. Edite o conteúdo em `index.html`. Textos em português ficam no HTML; a versão em inglês fica no atributo `data-en` do mesmo elemento.
2. Para regerar os PDFs, abra a página no navegador e use **Imprimir → Salvar como PDF** (o layout de impressão já está configurado).

## Contato

- E-mail: allanlealluz@gmail.com
- LinkedIn: https://www.linkedin.com/in/allan-leal-programmer/
- GitHub: https://github.com/allanlealluz

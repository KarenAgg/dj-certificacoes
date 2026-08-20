# Agg Translations — Website

Site institucional da Agg Translations, com formulário de solicitação
de orçamento para tradução certificada de documentos.

> **Status:** em desenvolvimento — ainda não publicado.

🔗 **Live Preview:** _(em breve — será adicionado aqui assim que o
GitHub Pages estiver ativado)_

![Preview do site](docs/preview.png)

## Stack

- HTML5 + CSS3 (sem framework)
- JavaScript vanilla
- Fontes: Source Serif 4, Inter, IBM Plex Mono (Google Fonts)

## Estrutura

```
agg-site/
├── index.html          # Home
├── services.html         # Serviços & Preços
├── how-it-works.html      # Como Funciona
├── quote.html               # Solicitar Orçamento (formulário)
├── about.html                 # Sobre
├── faq.html                    # FAQ & Contato
├── css/
│   └── styles.css
└── js/
    └── script.js
```

## Como visualizar localmente

Não precisa de servidor — é só abrir o `index.html` direto no navegador
(duplo clique, ou clique direito → Abrir com → navegador).

## Formulário de orçamento

O `quote.html` envia os dados via `fetch()` para um backend separado
(repositório `agg-quote-backend`), que precisa estar rodando para o
envio funcionar. A URL da API está configurada em `js/script.js`,
na constante `QUOTE_API_URL`.

## Paleta

| Cor | Hex | Uso |
|---|---|---|
| Navy | `#0B1830` | textos, header, footer |
| Gold | `#C9A227` | destaques, CTAs |
| Paper | `#F6F3EC` | fundo |

## Próximos passos

- [ ] Publicar o site (GitHub Pages ou similar)
- [ ] Publicar o backend do formulário e atualizar `QUOTE_API_URL`
- [ ] Ajustes finais de conteúdo com a Michele

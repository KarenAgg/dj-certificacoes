# Agg Translations — Website

A business website for Agg Translations, featuring a quote request
flow for certified document translation.

> **Status:** in development — not yet live.

# 🔗 **Live Preview:** [https://karenagg.github.io/dj-certificacoes/]

**[Live Preview →](https://karenagg.github.io/dj-certificacoes/)**

> > > > > > > 7db3fd71924b35210b6a652333b58cad68e34c21

![Site preview](docs/preview.png)

## Stack

- HTML5 + CSS3 (no framework)
- Vanilla JavaScript
- Fonts: Source Serif 4, Inter, IBM Plex Mono (Google Fonts)

## Structure

```
agg-site/
├── index.html          # Home
├── services.html         # Services & Pricing
├── how-it-works.html      # How It Works
├── quote.html               # Request a Quote (form)
├── about.html                 # About
├── faq.html                    # FAQ & Contact
├── css/
│   └── styles.css
└── js/
    └── script.js
```

## Running locally

No server needed — just open `index.html` directly in a browser
(double-click, or right-click → Open with → browser).

## Quote form

`quote.html` submits data via `fetch()` to a separate backend
(`agg-quote-backend` repo), which needs to be running for the
submission to actually go through. The API URL is set in
`js/script.js`, in the `QUOTE_API_URL` constant.

## Color palette

| Color | Hex       | Usage                |
| ----- | --------- | -------------------- |
| Navy  | `#0B1830` | text, header, footer |
| Gold  | `#C9A227` | highlights, CTAs     |
| Paper | `#F6F3EC` | background           |

## Next steps

- [ ] Deploy the quote backend and update `QUOTE_API_URL`
- [ ] Final content review with the client

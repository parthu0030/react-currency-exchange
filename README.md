# React Currency Converter

A currency converter built with React that fetches live exchange rates and converts between more than 150 currencies.

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=flat&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?style=flat&logo=tailwindcss&logoColor=white)
![Status](https://img.shields.io/badge/status-learning%20project-lightgrey?style=flat)

**Live demo:** https://parthu0030.github.io/react-currency-exchange/

## Overview

Practice project for working with a public REST API from React. A custom hook,
`useCurrencyInfo`, fetches the latest rates for the selected base currency from the free
[ExchangeRate-API open endpoint](https://www.exchangerate-api.com/docs/free) (`open.er-api.com`, no API key needed),
and the UI recalculates the converted amount whenever the amount or currencies change.

## Features

- Live rates for the selected "from" currency, refetched when it changes
- Currency dropdowns populated from the API response
- Swap button that exchanges the two currencies and amounts
- Converted amount updates as you type; the Convert button recalculates on demand
- Reusable `InputBox` component (label, amount input, currency select)

## Tech Stack

| Layer | Technology |
| --- | --- |
| UI | React 19 (hooks, `useId`) |
| Data | Fetch API, ExchangeRate-API open endpoint |
| Styling | Tailwind CSS 4 |
| Build | Vite 7, ESLint 9 |

## Project Structure

```text
src/
├── App.jsx                     # amount/currency state, swap and convert logic
├── hooks/useCurrencyInfo.js    # fetches and normalises rates for a base currency
└── components/InputBox.jsx     # reusable amount + currency selector
```

## Run locally

Requires Node.js 20 or newer.

```bash
git clone https://github.com/parthu0030/react-currency-exchange.git
cd react-currency-exchange
npm install
npm run dev        # starts Vite on http://localhost:5173
```

Other scripts: `npm run build` (production build to `dist/`), `npm run preview`, `npm run lint`.

## Deployment

Every push to `main` is built and published to GitHub Pages by
[`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml). The workflow passes
`--base=/<repo-name>/` to `vite build`, so the local dev server is unaffected.

## Known limitations

- Rates come from a free endpoint that updates about once a day, so they are indicative only.
- `framer-motion` is listed in `package.json` but not used yet.

## What I learned

- Writing a custom hook that wraps `fetch` and `useEffect`
- Normalising API data before it reaches the UI
- Building a controlled, reusable form component

---

Built by **Parth Panchal** · [GitHub](https://github.com/parthu0030) · [LinkedIn](https://www.linkedin.com/in/panchal-parth-5414b6320)

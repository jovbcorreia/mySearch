# mySearch

A custom Google search interface built with Node.js and Express. Queries Google, scrapes the results with Cheerio, and renders them through a custom-styled web UI.

## Features

- **Custom search UI** — Clean homepage with a search input and custom icon
- **Google scraping** — Fetches and parses Google search results via Axios + Cheerio
- **Custom results page** — Injects scraped HTML into a custom layout with its own stylesheet
- **Static assets** — Custom search icon and CSS served from the `public/` folder

## Tech Stack

| | |
|---|---|
| Runtime | Node.js |
| Server | Express |
| Scraping | Axios + Cheerio |
| Templating | EJS |
| Frontend | HTML, CSS |

## Setup

### 1. Clone the repo

```bash
git clone git@github.com:jovbcorreia/mySearch.git
cd mySearch
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run

```bash
node index.js
```

Open `http://localhost:3000` in your browser, type a query, and hit **Search**.

> **Note:** Google may block automated scraping requests. If results fail to load, you may need to add request headers (e.g. `User-Agent`) to the Axios call in `index.js`.

# LeadPredictor

A browser calculator that works backwards from a revenue target to the number of customers, leads and prospects a campaign needs, month by month. It is available in English, Bulgarian and German.

## Run it

You need [Node.js](https://nodejs.org/) 24 or later.

```
npm install
npm run dev
```

Then open the address that the second command prints.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the app and reloads it when the code changes |
| `npm test` | Runs all tests once |
| `npm run build` | Checks the types and builds the app into `dist/` |
| `npm run preview` | Serves the built app |

## How it calculates

```
customers = total revenue / average order value
leads     = customers / lead response rate
prospects = leads / prospect response rate
```

The specification is in [docs/](docs/decisions.md).

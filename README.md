# Portfolio — dvdjnbr

Live: **https://portfolio.dvdjnbr.fr**

Portfolio data analyst / data ingénieur, construit avec [Astro](https://astro.build). Chaque projet est une carte avec visuel (image ou boucle vidéo) et lien vers la démo en ligne.

## Projets

| Projet | Stack | Démo |
|---|---|---|
| Watt-Watcher | Azure Functions, Supabase, FastAPI, React, Terraform | https://watt-watcher.dvdjnbr.fr |
| NYC Taxi Pipeline | Snowflake, dbt, Streamlit, DuckDB, Docker | https://nyc-taxi.dvdjnbr.fr |
| Qualité de l'eau potable — France 2024 | Databricks, Delta Lake, Azure, Terraform | https://qlt-eau-fr-24.dvdjnbr.fr |
| Wa-Tor | Python, FastAPI, React, Docker | https://wa-tor.dvdjnbr.fr |
| Tic-tac-toe | Python | https://tictactoe.dvdjnbr.fr |

## Développement

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # sortie dans dist/
npm test         # tests Playwright
```

Ajouter un projet : un dossier dans `src/content/projects/<id>/` avec un `index.md` (title, description, url, tags, accent, order).

## Déploiement

Chaque push sur `main` déclenche `.github/workflows/deploy.yml` : SSH vers le VPS, `git pull`, `npm install`, `npm run build`.

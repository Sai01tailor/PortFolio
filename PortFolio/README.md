# Portfolio frontend

See the [main template guide](../README.md) for setup, personalisation, localStorage updates, contact backend configuration and deployment.

Run these commands in this directory:

```sh
npm ci
npm run dev
npm run test:content
npm run build
npm run preview
```

Display content is in `src/data/portfolio.json`. Increment `CONTENT_VERSION` in `src/api/portfolioClient.js` when changing that content. The contact form uses the separate Express/MongoDB backend; browsing the portfolio does not require it.

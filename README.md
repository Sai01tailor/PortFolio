# Sketchbook Portfolio

A responsive developer portfolio with a hand-drawn room, checkerboard floor, animated pill navigation, project viewers, skills cards and achievements. Built with React, Vite, Tailwind CSS, Motion and GSAP.

The included content belongs to Sai Tailor and is sample content for customisation. Replace the identity, projects, claims, links and images with your own before publishing.

## Quick start

Use GitHub's **Use this template** button if available, or fork/clone this repository:

```sh
git clone https://github.com/Sai01tailor/PortFolio.git
cd PortFolio/PortFolio
npm ci
npm run dev
```

Open the local URL printed by Vite. Node.js 22.17 was used for validation; use a compatible Node.js installation with npm.

**The frontend runs without a backend or database.** Public display data is bundled locally and stored in the visitor's browser. The contact form is the exception: sending a message requires the Express/MongoDB backend described below.

## Project structure

```text
README.md
PortFolio/                     # Frontend; run npm commands here
  public/images/               # Project artwork and screenshots
  src/data/portfolio.json       # Projects, socials, skills, timeline, achievements
  src/api/portfolioClient.js    # Versioned localStorage content layer
  src/api/axiosClient.js        # Contact API connection
  src/Components/Home/Hero.jsx  # Intro text and room geometry
  src/Components/Home/Hero.css  # Responsive room layout
  src/Components/Header.jsx    # Desktop navigation
  src/Components/MobileMenu.jsx
  src/Components/SketchyFilters.jsx
  tests/portfolio-content.test.mjs
Server/                        # Optional for browsing; required for contact submissions
  server.js
  controllers/contactController.js
  .env.example
```

## 1. Make it yours

Some text is part of the page components, rather than the content JSON:

| What to change | File inside `PortFolio/` |
| --- | --- |
| Greeting and name | `src/Components/Home/Hero.jsx` |
| Home biography | `src/Components/Home/AboutMe.jsx` |
| About-page biography | `src/Components/AboutPage/BiographySection.jsx` |
| Featured projects, full project list and profile links | `src/data/portfolio.json` |
| Hardcoded statistics below the project grid | `src/Components/WorkPage/Grid.jsx` |
| Hardcoded achievement highlights | `src/Pages/Achievement.jsx` |
| Footer name, copyright and emergency fallback links | `src/Components/Footer.jsx` |
| Tab title, favicon and search/share metadata | `index.html` |

Search `src/` for `Sai`, `SVNIT`, `tailorsai123`, `1210` and `1138` to catch remaining example identity and statistics. Do not keep the sample accomplishments unless they are yours.

## 2. Edit the content

Update `PortFolio/src/data/portfolio.json`. It contains six arrays:

| Array | Contents |
| --- | --- |
| `projects` | Project cards and viewer details |
| `socials` | Contact-page and footer links |
| `achievements` | Achievement cards and viewer details |
| `techStack` | Flipping technology cards |
| `skills` | Skill clusters on the About page |
| `timeline` | About-page milestone timeline |

A project looks like this:

```json
{
  "name": "My project",
  "imageSrc": "/images/my-project.webp",
  "image": "/images/my-project.webp",
  "link": "https://github.com/your-name/your-project",
  "description": "What the project does and what you built.",
  "isFeatured": true,
  "order": 1,
  "content": [
    { "id": 1, "type": "heading", "text": "Overview" },
    { "id": 2, "type": "para", "text": "Explain the problem and your contribution." },
    { "id": 3, "type": "image", "src": "/images/my-project.webp", "text": "Project screenshot" }
  ],
  "links": {
    "source": "https://github.com/your-name/your-project",
    "live": null,
    "certificate": null
  }
}
```

- Set both `image` (home card) and `imageSrc` (Works card).
- Use `isFeatured: true` to show a project on the homepage.
- Keep the arrays in the intended display order; the local reader does not sort by `order`.
- Viewer content supports `heading`, `para` and `image`. Give each block a unique `id` within its project.
- Use `null` for unavailable source, live or certificate links; their buttons stay hidden. Keep `link` as a real URL for the homepage's **See Full** action.
- Store images and certificate PDFs in `public/`, then reference them with root-relative paths, for example `/images/my-project.webp` or `/certificates/my-award.pdf`.
- Social entries use `id`, `label`, `href`, `hoverRotate`, `hoverScale` and `order`. Use `id: "email"` and a `mailto:` URL for email.
- Achievement entries use `title`, `description`, `content` and `links`. Viewer link keys can include `source`, `live`, `certificate`, `codeforces` and `leetcode`.
- Technology entries use `name` and `type`; skill clusters use `title`, `skills`, `position`, `rotation` and `color`; timeline entries use `title`, `description`, `year` and `side`.

Retain the expected field types. The cache validator expects all six sections to be nonempty arrays; to omit a section entirely, also adjust its component and validator.

## 3. Publish content updates without stale caches

1. Change `src/data/portfolio.json`.
2. Increment `CONTENT_VERSION` in `src/api/portfolioClient.js`, for example from `2026-12-21.2` to `2026-12-22.1`.
3. Build and deploy the updated frontend.

On the first visit, bundled content is saved under the localStorage key `sai-portfolio:content`. On later visits, the matching version is reused. A changed version replaces old cached content. Malformed or incomplete storage is rebuilt; blocked/full storage falls back to bundled content in memory.

For local testing, remove just `sai-portfolio:content` using your browser's Application/Storage panel and reload. Browser storage is per origin, so localhost and your published domain have separate caches.

This caches **display data only**. It is not full offline support: loading the application, images and other assets still requires the site to be reachable. No contact messages or credentials are stored by this cache.

`Server/seed.js` and the older API-oriented content notes are not the active frontend content source. Editing/seeding the database will not update the displayed portfolio.

## 4. Configure the contact form

The existing form posts to `/api/v1/contact`. To enable it:

1. Create a MongoDB database and obtain its connection string.
2. Copy `Server/.env.example` to `Server/.env`; fill in `MONGO_URI` and `CLIENT_URL`.
3. In a separate terminal:

   ```sh
   cd Server
   npm ci
   npm run dev
   ```

4. Copy `PortFolio/.env.example` to `PortFolio/.env`. Set `VITE_API_BASE_URL` to the server origin, such as `http://localhost:5000`—**do not append `/api/v1`**.
5. Restart Vite after changing the frontend environment file.

The form saves messages in MongoDB. WhatsApp notifications are optional: configure the four Twilio variables on the server if desired. Without them, messages are still saved and notifications are disabled. Twilio setup, recipient eligibility and service charges are separate from this template.

For production, set `CLIENT_URL` to your exact frontend origin (comma-separated for multiple origins), and use the HTTPS backend origin for `VITE_API_BASE_URL`. Vite embeds `VITE_` variables in the public frontend bundle: put database passwords and Twilio tokens **only on the server**. Keep real `.env` files out of Git.

Do not run `npm run seed` for contact setup. That legacy command clears portfolio content collections and is unnecessary for the locally bundled frontend.

If you only deploy the frontend, visitors can browse and use profile/email links, but **the contact form cannot send messages** until its backend is configured.

## 5. Adjust the appearance

- Keep the wall and floor coordinates together in `Hero.jsx`; they share one SVG projection to avoid gaps on different screen sizes.
- Use `Hero.css` for responsive room height, typography and greeting placement.
- The paper effect lives in `SketchyFilters.jsx`. Its arithmetic composite must not add white over source content (`k3` is `0`), or cards will look faded.
- Desktop header items are in `Header.jsx`; mobile items are in `MobileMenu.jsx`. Keep their paths in sync with `App.jsx`.
- Replace the included BidKar favicon, GitHub avatar and generated **CONCEPT PREVIEW** images with your own project screenshots. Concept previews are illustrations, not product screenshots.

## 6. Validate and build

From `PortFolio/`:

```sh
npm run test:content
npm run build
npm run preview
```

The cache regression test covers first visits, repeat visits, cache versions, damaged data and unavailable storage. `npm run lint` runs the repository-wide ESLint rules; some original, unchanged components have existing lint findings. The modified components were checked separately. Vite may also report the existing large-JavaScript-chunk warning.

Check the site on a phone and desktop, open every project viewer, verify all public links and test the contact backend before sharing it.

## 7. Deploy

For a static host, use:

```text
Frontend root:   PortFolio
Build command:   npm run build
Output folder:  dist
```

Set `VITE_API_BASE_URL` in the host's build environment if using the contact form. Deploy `Server/` separately with its private environment variables.

Configure an SPA fallback so `/about-me`, `/works`, `/achievement` and `/contact` serve `index.html` on direct visits and refreshes. For hosts supporting a `_redirects` file, put `/* /index.html 200` in `PortFolio/public/_redirects`; for other hosts, configure the equivalent rewrite. A basic static host without a fallback will return 404 for these URLs.

Hosting at a domain root is the default. For subdirectory hosting, update Vite's `base`, React Router's `basename`, and the root-relative image/PDF URLs together.

## Template checklist

- [ ] Replace names, biographies, statistics and sample achievements.
- [ ] Add your projects, screenshots and real public links.
- [ ] Update metadata and favicon.
- [ ] Increment the content version.
- [ ] Configure the contact backend or clearly replace the form with your own contact method.
- [ ] Run the content test and production build.
- [ ] Configure route rewrites and test refreshed deep links.
- [ ] Publish without secrets, build artifacts or `node_modules`.

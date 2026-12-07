# Abhay Chauhan: portfolio

Source for https://abhay-chauhan25.github.io. A static site built with [Astro](https://astro.build).

## Run it

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # writes dist/
npm run preview  # serves dist/
```

## Where things are

- `src/data/`: all content. `projects.ts` holds the case studies, `site.ts` the profile, experience and skills, `builds.ts` the earlier builds.
- `src/assets/`: screenshots and photos. Astro resizes and converts them at build time.
- `src/themes/flow/`: the Flow-vis design (served at `/`).
- `src/themes/alley/`: the Signboard Alley design (served at `/alley/`).
- `public/media/`: the VoyagerAI demo videos.

Flow-vis is the main site. The Signboard Alley design is kept as a second version at `/alley/`, reached from the footer link and hidden from search engines.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages.

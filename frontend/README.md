# Mizu

Mizu is the landing page for problem statement 19, Daily Water Usage Monitor. The logo uses 水, the Japanese kanji for water.

Mizu adapts the supplied Marée project's Next.js App Router, TypeScript, local typography, shadcn/Base UI primitives, and motion patterns. It uses a fixed water usage example. The Java backend owns live readings, validation, and analytics.

## Run locally

Use Node.js 20.9 or newer. From the repository root:

```sh
cd frontend
npm install
npm run dev
```

Open http://localhost:3000 in your browser once Next.js is ready. The first install needs access to the npm registry. The landing page runs independently of the Java service.

```sh
npm run typecheck
npm run build
npm start
```

## Credits

Ocean photograph by [Christoffer Engström](https://unsplash.com/photos/photo-of-ocean-waves-at-daytime-wc9avd2RaN0) under the [Unsplash License](https://unsplash.com/license). DM Sans and Instrument Serif include their SIL Open Font Licenses in `app/fonts/`. The logo artwork uses a rendered Noto Serif CJK JP glyph.

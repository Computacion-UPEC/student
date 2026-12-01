# Oportunidades promo video

A 9:16 promo video (about 38 s, English, no voice-over) that presents the [Oportunidades](https://v0-student-orcin.vercel.app/oportunidades) page as an open job bank for IT students and graduates in Ecuador. It is built with [Remotion](https://www.remotion.dev/).

## Update the figures

The numbers and source names live in [`src/data.ts`](src/data.ts). The screenshots in [`public/`](public/) were taken from the live site. Refresh both before rendering a new cut.

## Render

Rendering runs on GitHub Actions ([`promo-video.yml`](../.github/workflows/promo-video.yml)) whenever a pull request changes `video/`, or by hand from the Actions tab. Download the `promo-video` artifact to get `promo.mp4` and one preview frame per scene.

To work on it locally:

```bash
npm install
npm run studio   # live preview in the browser
npm run render   # writes out/promo.mp4
```

Scene lengths follow the weekly editing rules from [trend-pattern-report](https://github.com/COMPUMAX-EC/trend-pattern-report): the first cut comes before 4.6 s, then there is a cut about every 5 s.

## Published copy

[`redes/oportunidades-promo.mp4`](redes/oportunidades-promo.mp4) is the rendered cut used for social posts. Instagram downloads Reels from a public URL, so it is kept in the repo.

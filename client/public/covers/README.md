# Project cover photos

Real project screenshots live here and are wired up in `server/data/projects.json`
with an `"image"` field:

```json
"image": "/covers/queueless.jpg"
```

Current files:

| Project       | File                | Source                                              |
| ------------- | ------------------- | --------------------------------------------------- |
| QueueLess     | `queueless.jpg`     | 1440×900 (16:10) live demo hero capture             |
| Notion Lite   | `notion-lite.jpg`   | 1440×900 (16:10) live app capture                   |
| Phone Backend | `phonebook.jpg`     | 1200×900 (4:3) crop of the supplied phonebook shot  |
| Bluehour      | `bluehour.jpg`      | 558×419 (4:3) crop of the supplied mobile shot      |
| Northspan     | `northspan.jpg`     | 1200×900 (4:3) live site capture                    |
| Carousel Hero | `carousel-hero.jpg` | 760×1118 portrait canvas around the 16:10 capture   |
| Hueloom       | `hueloom.jpg`       | 1440×1080 (4:3) live studio capture                 |

To swap one, replace the file (or point `image` at a new name) and run
`npm run build`. Keep the `cover` key too — the built-in SVG artwork is the
fallback if `image` is missing. Projects without an `image` show that SVG cover.

- `featured` cards: 16:10 crop.
- `standard` cards: 4:3 crop.
- `wide` card (Carousel Hero): tall side cover (≈ 2:3); a portrait canvas with
  the full screenshot centred on its own background works best.
- Modal: wide ≈ 3:1 banner; set `"imageFocus": "50% 61%"` on a project if the
  default `center 30%` crop cuts through its headline.

See the "Covers (the artwork)" section of the root README.md for details.

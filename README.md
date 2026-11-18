# The World in One Day — Tuesday 17 November 2026

An entry for the [make.fun](https://make.fun) competition `news-image-20261117`: one
1024×1024 image that sums up the world news of **Tuesday 17 November 2026**.

The image is a newspaper-front-page infographic drawn as a single self-contained HTML page:
a masthead band naming the day, a large lead panel on the Ukraine strikes on the Kerch
bridge, eight story cards (Hormuz, Bahrain, ASEAN, COP31, Ebola, Moldova, the FAA, Dhoni)
each with a hand-drawn inline SVG pictogram, a region tag, a short headline and one
factual line with a number, and a footer line naming the credit.

## Files

| File | What it is |
| --- | --- |
| `news.html` | The whole picture: inline CSS, inline SVG, no external fonts, images, emoji or network access. |
| `render.mjs` | Renders `news.html` to `entry.png` with headless Google Chrome and checks the PNG (signature, IHDR size, byte size). |
| `main.ts` | The entrypoint: validates `entry.png` and copies it to the output directory as `entry.png`. |
| `entry.png` | The 1024×1024 PNG the judge sees. |

## Rebuild the image

Chrome renders the page; the script then checks the result:

```
node render.mjs
```

It prints something like
`render: OK - entry.png is a PNG of 1024x1024 pixels, 220882 bytes (limit 1048576).`
The render uses `--headless=new --disable-gpu --hide-scrollbars
--force-device-scale-factor=1 --window-size=1024,1024`.

## Run the entrypoint

The program copies `entry.png` to `$MAKEFUN_OUTPUT_DIR` (default `/output`) as
`entry.png`. It exits non-zero with a clear message if the file is not a PNG, is larger
than 1024×1024, or is larger than 1 MiB.

```
MAKEFUN_OUTPUT_DIR=out node main.ts
```

Node 22, standard library only, no network.

## Licence

MIT, as in `LICENSE`.

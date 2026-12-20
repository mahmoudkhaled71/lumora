# Lumora optimization and responsive report

## Project size

| Measurement | Before | After |
| --- | ---: | ---: |
| Complete project folder | 1,868,442 bytes (1.78 MiB) | 364,729 bytes (0.348 MiB) |
| Image assets combined | 1,586,024 bytes | 76,158 bytes |

The project folder is 80.5% smaller. The image assets are 95.2% smaller. The question banks and their metadata remain unchanged.

Largest files after optimization: `public/data.js` — 178,917 bytes; `app.js` — 64,781 bytes; `public/assets/lumora-books-cutout.webp` — 49,448 bytes; `styles.css` — 39,802 bytes; `public/assets/lumora-background.webp` — 26,710 bytes.

| Asset | Before | After | Change |
| --- | ---: | ---: | ---: |
| Book illustration | 1,551,565-byte PNG, 1536 × 1024 | 49,448-byte transparent WebP, 768 × 512 | 96.8% smaller |
| Background | 34,459-byte JPEG, 1280 × 720 | 26,710-byte WebP, 1280 × 720 | 22.5% smaller |

Both replaced source-format assets were removed after updating the references. No duplicate files were found. The project has no third-party runtime library or external network dependency. The hero illustration is loaded eagerly because it appears above the fold; there are no other content images to lazy-load.

## Responsive and functional checks

Edge browser checks covered these viewport sizes: 1920 × 1080, 1600 × 900, 1440 × 900, 1366 × 768, 1280 × 720, 1024 × 768, 768 × 1024, 820 × 1180, 430 × 932, 390 × 844, 375 × 812, and 360 × 800.

Across 132 layout checks, there were no horizontal overflow cases or interactive controls outside the viewport. The checks covered the home, materials, challenges, subject content, active training, active exam, and progress views. The compact menu, keyboard dismissal, Arabic/English switching, and theme switching were also checked.

The existing study-flow regression checks passed 20 of 20. A finished training activity remained in local storage after reload.

At 1920 × 1080, a local Edge `file://` load recorded 44 ms to DOMContentLoaded and 50 ms to the load event. This measures local file loading, not a network-hosted deployment. The initial page's local source files total 360,228 bytes, including both WebP assets.

## Project contents

The project is static and self-contained: `index.html`, `styles.css`, `app.js`, `public/data.js`, the two WebP assets under `public/assets/`, and `README.md`. Open `index.html` directly in a modern browser to run it.

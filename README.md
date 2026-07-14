# Hold Trainer

A self-contained, single-file holding-pattern trainer for instrument pilots — a
rotating-card heading indicator that flies real entry maneuvers (Direct,
Teardrop, Parallel), plus an "About Holding" reference tab with a fuel (B-A-R)
calculator, wind-correction calculator, a step-by-step entry-building demo,
and a knowledge check.

No build step, no dependencies — it's one HTML file with inline CSS/JS.

## Run it locally

Just open `index.html` in a browser. That's it.

## Deploy with GitHub Pages

1. Push this repo to GitHub.
2. In the repo, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to `Deploy from a branch`,
   branch `main` (or whichever you use), folder `/ (root)`.
4. Save. GitHub will publish it at `https://<your-username>.github.io/<repo-name>/`.

The included `manifest.json` and icon set mean visitors can also "Add to Home
Screen" on iOS/Android for an app-like icon and standalone launch.

## Files

```
index.html                 the app
favicon.ico                browser tab icon (16/32/48 multi-size)
manifest.json               web app manifest (Android/PWA install)
icons/
  favicon-16.png
  favicon-32.png
  apple-touch-icon.png      180x180, iOS home screen icon
  icon-192.png               Android home screen icon
  icon-512.png                Android/PWA splash & store icon
  icon-512-maskable.png       Android adaptive icon (safe-zone padded)
```

## Practice tool only

Not for real-world navigation. Regulatory figures (holding speeds, leg
timing) are sourced from the FAA Aeronautical Information Manual §5-3-8 at
time of writing — always defer to current official guidance.

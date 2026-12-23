# Hold Trainer

A holding-pattern trainer for instrument pilots: graded practice (entry, leg,
speed) with a rotating-card heading indicator that flies the entry and the
hold, drills (entry sprint, wind, timing, speeds, knowledge check), and a
Learn reference. Single-file web app (`index.html`) wrapped for iOS with
Capacitor.

## Run in a browser
Open `index.html`.

## iOS app
Requires Node 22+ and Xcode.

```
npm install
npm run sync      # copies the web app into www/ and syncs the iOS project
npm run open      # opens Xcode
```

In Xcode: select the **App** target → Signing uses team 79ZWZ73ZXF (automatic).
Product → Archive → Distribute App → App Store Connect.

- Bundle ID: `com.checkridesbymike.holdtrainer`
- Store listing: `store/APP-STORE-LISTING.md`; screenshots in `store/screenshots/`
- Privacy/support pages live at mikemcmah2.github.io/holdtrainer/

## Files
```
index.html        the app
fonts/            bundled Barlow Condensed (SIL OFL) for offline use
icons/            web icons
icon-1024.png     App Store icon
ios/              Capacitor iOS project
scripts/          build-web.mjs (copies the web app to www/)
store/            App Store listing and screenshots
```

## Practice tool only
Not for real-world navigation. Figures follow the FAA AIM 5-3-8 and 14 CFR
91.185 at the time of writing — always defer to current official guidance.

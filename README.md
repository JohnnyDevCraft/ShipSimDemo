# ShipsMS demos

The Mission Protocol demo consoles are **one Angular app** at `/ShipSimDemo/app/`: the station picker and all 23 consoles as hash routes (`app/#/helm`, `app/#/battery`, ...). Switching stations (picker, Quick switch, **‹ Stations**, links between consoles, Reset demo) never loads a new page or opens a tab, so browser fullscreen and the installed app stay as they are. Every old address (`<Console>/index.html`, `<Console>/`, the root, `Weapons/`) is a small redirect page into the matching route. The site is published to GitHub Pages from the ShipSimDemo repository: see **Publishing to ShipSimDemo**, **Migration from the separate demo pages**, **Rollback**, **Device checklist** and **Old addresses** below.

## Workspace

Everything editable is in the private `demo-app/` workspace (never published):

- `demo-app/consoles/<Console>/index.html` and its stylesheets: each console's markup and look, the behaviour and visual reference of record. `demo-app/consoles/Shared/` holds the shared stylesheets.
- `demo-app/static-src/`: the consoles' readable scripts (`Shared/` for the common ones: `console-ui.js`, `quick-switch.js`, `demo-combat.js`, `demo-battle.js`, the 3D `scene.bundle.js`, ...).
- `demo-app/projects/station-picker/`: the Angular app. `stations/console-sandbox.ts` runs a console's unchanged scripts with their page globals (timers, frames, window and document listeners, audio, storage, `location`) bound to the app, so a console is paused when closed, resumed on return and torn down on Reset demo; links and `location` changes to demo pages become router navigation. Helm, DOT Bay, Life Support and Science keep their timers running while closed (their systems carry on); the other consoles keep their values and pause. Only the most recent closed 3D console is kept (tablet memory). `stations/generated/` is generated (ignored by Git).
- `demo-app/pwa/inventory.json`: the one station list (routes, quick switch, redirects, tests); `demo-app/pwa/worker/`: the service worker source.
- `scripts/build-consoles.cjs` turns each console page into a lazy route module (markup, its CSS scoped to the console's root element, its scripts in page order); `scripts/build-redirects.cjs` writes the redirect pages; `scripts/build-pwa.cjs` builds the app into `app/`, bundles `sw.js` and writes the precache list; `scripts/check-publish.cjs` and `scripts/publish-copy.cjs` check and copy a publish tree. Tool paths come from `scripts/lib/tools.cjs` (the workspace's own install; `ESBUILD` and `PLAYWRIGHT_MODULE` override).

Edit the sources in `demo-app/`, never the generated or built files.

## Build, check and test (from a clean checkout)

```sh
cd Demo/demo-app
npm ci                                   # the workspace's own lockfile (Node 24, see .nvmrc)
npx playwright install chromium webkit   # browsers for the tests
npm run build                            # redirect pages, console modules, app -> ../app, sw.js, precache list
npm run check                            # generated modules, redirects, sw.js and precache list are up to date
npm test                                 # Node unit tests (tests/*.test.cjs)
npm run test:e2e                         # browser tests in Chromium and WebKit (tests/run-e2e.cjs)
node ../scripts/publish-copy.cjs <target>   # copy the publish tree
node ../scripts/check-publish.cjs <target>  # no private source, maps or secrets; every redirect; Pages limits; worker matches
```

`npm run build:picker` rebuilds only the console modules and the app. Icons are committed; `node ../scripts/build-pwa.cjs --icons` re-renders them (macOS `sips`).

## Fullscreen in a Chrome tab (no install)

Every demo console has **Enter Fullscreen** in its menu (☰ in the header bar, near the top of the menu, under Quick switch). It works in an ordinary browser tab, nothing to install: on the public site **https://johnnydevcraft.github.io/ShipSimDemo/** (for example **https://johnnydevcraft.github.io/ShipSimDemo/Helm/index.html**) and on a local preview alike, `http://` included.

- **Android (Chrome):** open a demo → ☰ → **Enter Fullscreen**. Chrome's address bar and tabs go away at once and the console fills the screen. Android may still show its status and navigation bars when you swipe in from an edge; a web page cannot keep them hidden for good.
- **Leaving:** ☰ → **Exit Fullscreen**, or Android **Back** (Esc on a desktop). The menu always shows the real state, however fullscreen ended.
- **Switching consoles:** the consoles are one app, so fullscreen stays on when you switch (Quick switch, **‹ Stations**, links between consoles). After you or the browser leave fullscreen, the app never goes back into it by itself.
- **When it is not possible:** a browser that cannot show a page fullscreen (iPhone Safari) or refuses it says so in a short notice at the bottom of the screen, and the console carries on as it was.
- In the installed app below there is no fullscreen control and the app never asks for fullscreen. A tab in browser fullscreen is still a tab: it keeps the control.

## Install on a tablet (preview)

The demos are also one installable app (a progressive web app) for a tablet in landscape: **https://johnnydevcraft.github.io/ShipSimDemo/app/** (live once the pull request that adds `app/` and `sw.js` is merged into `master`). The public page above is unchanged and cannot be installed during the preview.

- **Android (Chrome, ONN 8-inch):** open the URL on Wi-Fi → Chrome menu → **Install app** → open **MPS Demos** from the home screen → keep the station picker open until it says **Offline ready**.
- **iPad (Safari):** open the URL → **Share** → **Add to Home Screen** → open the app from its icon (it keeps its own storage, separate from Safari) → keep the picker open until **Offline ready**.
- The first set-up downloads about 210 MB: every demo, sound and 3D model. **Preparation failed · Retry** means a download failed or storage ran out (the reason is shown); reconnect or free space and tap **Retry**, and it carries on where it stopped. **Update** appears when a new version is published.
- **Fullscreen (Android):** the installed app opens fullscreen: no Chrome address bar or tabs, and Android's status and navigation bars are hidden. Swipe in from the top or bottom edge to show them (they hide again after about 3 seconds); the on-screen keyboard also shows them while it is open. A Chrome tab showing the same address keeps Chrome's bars; that is expected.
- **Leaving the app:** swipe in from the edge, then use **Back** or **Home**. **Back** on a demo returns to the station picker, and **Back** on the picker leaves the app. **‹ Stations** (labelled *Back to stations*) also returns to the picker.
- **Where it installs:** only from the HTTPS address above. `http://localhost` and `http://127.0.0.1` count as secure, so a desktop browser can install from the local preview for testing, but a tablet on the local network cannot: an `http://<ip>` address (for example `http://192.168.1.20:18087/ShipSimDemo/app/`) is not a secure origin, so Chrome offers no install, registers no service worker and works only online, and **Add to Home screen** there only makes a shortcut that opens in a Chrome tab, not fullscreen.
- **Already installed before fullscreen:** open the app → tap **Update** → close it, and leave the tablet charging on Wi-Fi; Chrome refreshes the installed app within a day of a later launch. To force it: Chrome → `about://webapks` → **Update** next to MPS Demos, then close and reopen the app. If it still opens with the status bar, uninstall MPS Demos and install it again.
- **iPad:** the Home Screen app stays as it was (the status bar stays visible; iPadOS does not hide it for web apps).
- **iPad Home Screen app, bottom strip (WI-147):** iPadOS gives a Home Screen web app with `viewport-fit=cover` and the translucent status bar a layout viewport shorter than the screen it paints: on a 12.9-inch iPad Pro in landscape, 992 of 1024 px (`100vh` 1024, `100dvh` 992, safe areas top 32 and bottom 20), so everything anchored to the bottom stopped 32 px short. The app lays every station out in a box that reaches the screen edge: in an installed app each station is sized to the large viewport (`100lvh`, the painted screen) and its viewport units follow it, and the shell also measures the window at run time (`shell/station-box.ts`, `shell/station-viewport.ts`). Panels and the top bar stay clear of the status bar; docks and command strips sit on the bottom edge, with the home indicator drawn over the dock's own background below its buttons (the first fix lifted them by the 20 px inset, which left a strip under every dock). Browser tabs and browser fullscreen keep the layout viewport; on Android `100lvh` equals it, so nothing moves there. After updating, remove the old Home Screen icon and add it again. The station picker's status line has **Details** with the full viewport reading if it ever needs checking again. The status bar itself is drawn by iPadOS and stays visible.
- **Desktop Chrome:** an installed app stays a normal app window. In a desktop browser that has opened `/app/` before, a demo page viewed in full screen (F11) may show **‹ Stations**, and that tab keeps it until it is closed; it only leads to the station picker.
- In the app every demo has a **‹ Stations** control beside the emblem; links to the public page and links that would open another tab stay in the app window, so one console is shown at a time. Linked consoles keep the session when you switch: Helm's ship keeps flying on View Screen and Navigation, and DOT Bay's repairs carry on in Command.
- Limits: iPad cannot lock landscape; sound unlocks with a tap on each station; on Android the installed app may open links to the public page; a wrong address under `/app/` shows GitHub's 404 until the app has been opened once; Helm, DOT Bay, Life Support and Science carry on while another console is open in the same app (not after the app is closed).
- Offline: emulated in Chromium, all 23 demos open with their 3D models and sounds from a cold start with no network. Real-device (Android and iPad) results are reported separately once the device checklist has been run; until then no offline claim is made for real devices. Layout: every demo fits 960×600 (the whole 8-inch screen, as the fullscreen app gets it) and 1280×800 in emulation, with **‹ Stations** at least 44×44; Torpedo Assembly's Impact/Proximity options sit on its Configure page and fit once it is open (still on the device checklist).

How it works: `app/` is the single app (built from the private `demo-app/projects/station-picker`; its manifest asks for `"display": "fullscreen"`, and browsers that cannot do fullscreen fall back to a standalone window), `sw.js` is the service worker at the site root (scope `/ShipSimDemo/`, registered by `app/`), and `app/precache-manifest.json` lists every published file with its SHA-256. In a browser tab the full offline set (models and sounds) downloads only after **Make available offline** on the picker; the installed app prepares it automatically. See **Build, check and test** above for the commands.

## Local preview

The app is built for `/ShipSimDemo/app/`, so a preview must serve the site under `/ShipSimDemo/`, as GitHub Pages does (a plain server at `/` loads the picker's shell but not the app). From the ShipSimV2 repository root:

```sh
node Demo/scripts/preview.cjs ../ShipSimDemo 18087   # a ShipSimDemo working copy (or any publish tree)
node Demo/scripts/preview.cjs Demo 18087             # this build, before it is published
```

Open http://localhost:18087/ShipSimDemo/ (it redirects to the station picker at `/ShipSimDemo/app/`). Old addresses work too, for example http://localhost:18087/ShipSimDemo/Helm/. No simulator server or account is needed; demo state is local sample state. `localhost` counts as a secure origin, so the worker, Offline ready and desktop install work in the preview.

## Publishing to ShipSimDemo

ShipSimDemo (https://github.com/JohnnyDevCraft/ShipSimDemo, served at https://johnnydevcraft.github.io/ShipSimDemo/) holds only a publish of this build: GitHub Pages serves its `master` branch, with no staging host, so **merging to `master` is the release**. Everything published comes from one ShipSimV2 commit on `main` (the source commit, S); never edit the ShipSimDemo copy by hand. From the ShipSimV2 repository root, with ShipSimDemo checked out next to it:

```sh
git switch main && git pull --ff-only                    # S: the commit you publish (record its full SHA)
(cd Demo/demo-app && npm ci && npm run build && npm run check && npm test)
git -C ../ShipSimDemo switch -c release/single-app-$(git rev-parse --short=7 HEAD) origin/master
git -C ../ShipSimDemo rm -rq -- . ':!.gitignore' ':!README.md'   # explicit removal: nothing old is left behind
node Demo/scripts/publish-copy.cjs ../ShipSimDemo        # the publish tree (no demo-app/, scripts/ or tests/)
cp Demo/README.md ../ShipSimDemo/README.md               # the two READMEs stay identical
node Demo/scripts/check-publish.cjs ../ShipSimDemo       # private source, maps, secrets, redirects, Pages limits, worker
node Demo/tests/release/run-release.cjs                  # release tests against ../ShipSimDemo (see below)
git -C ../ShipSimDemo add -A
git -C ../ShipSimDemo commit -m "Publish ShipSimV2 $(git rev-parse HEAD)"
```

Push the release branch and open a pull request into `master` that names S, lists what changes for visitors and links the address table. **Merge it as a merge commit** (not squash or rebase) so that rollback is a single `git revert -m 1`. GitHub Pages builds within about a minute; the live site may then show the previous pages for up to 10 minutes (Pages caches with `max-age=600`). After that window, run the live checks and the device checklist:

```sh
DEMO_BASE=https://johnnydevcraft.github.io/ShipSimDemo RELEASE_CASES='TEST-00[57]' ENGINES=chromium node Demo/tests/release/release-app.cjs
```

Release tests (`Demo/tests/release/`; `RELEASE_ROOT` picks the tree, default `../ShipSimDemo`; `SOURCE_SHA` defaults to this repository's `HEAD`):

```sh
node Demo/tests/release/run-release.cjs                       # all release tests, then the app's suites on the published tree
node --test Demo/tests/release/release-tree.test.cjs          # source commit, parity with a fresh publish, forbidden content, limits, install identity
node --test Demo/tests/release/release-readme.test.cjs        # this README's release sections and the address table
node Demo/tests/release/release-app.cjs                       # 23 routes, in-app switching, 150 old-address cases, local preview
node Demo/tests/release/release-rehearsal.cjs                 # old -> new -> old on one profile: settings kept, old addresses online and offline, rollback
RELEASE_MERGE=<sha> RESULTS_FILE=<file> node --test Demo/tests/release/release-after.test.cjs   # after the merge: revert check, evidence
```

## Migration from the separate demo pages

What changes for someone who already uses the demos:

- **One app, one icon.** The installed app keeps its identity (`/ShipSimDemo/app/`, scope `/ShipSimDemo/`, worker `/ShipSimDemo/sw.js`), so it updates in place; no second icon appears and nothing needs reinstalling.
- **Settings are kept.** Key bindings (Helm, Fighter), sound, View Screen settings, plotted destinations, critical damage and the other saved demo state are read by the app in the same form.
- **Old bookmarks keep working.** Every old address redirects into the app (see **Old addresses**), with its query (`?models=0`, `?battle=0`) applied to the station it opens.
- **Applying the update on a device that already has the demos:** open the installed app (or the `/app/` tab), **wait until the picker says Offline ready**, then tap **Update**. Tapping Update while offline preparation is still downloading can stall the reload for minutes on the old version (it cannot be fixed in the old picker); if that happens, close the app completely and open it again. Until the update is applied, an old address still shows the old page from the device's cache; afterwards it redirects.
- **Visitors without the app** get the new site on their next visit, but GitHub Pages may serve the previous pages for up to 10 minutes after a release.
- The full offline set is about 196 MB; models and sounds that did not change are not downloaded again.

## Rollback

Rollback is a revert of the release merge on ShipSimDemo `master` (`git revert -m 1 <release merge>`): no history rewrite and no force push.

```sh
git -C ../ShipSimDemo switch -c revert/single-app origin/master
git -C ../ShipSimDemo revert -m 1 <release merge SHA>
git -C ../ShipSimDemo push -u origin revert/single-app   # open a pull request and merge it normally
```

The revert brings back the previous site byte for byte, including its `sw.js`. Devices that had upgraded are offered the previous version: before a station has started, the app shows **Updating** and restarts into the old picker (if the check takes longer than about 3 seconds, the app starts and offers **Update** instead); with a station open, **Update** appears and nothing reloads until it is tapped. Only files whose content differs are downloaded; unchanged models and sounds stay cached (both versions key files by their SHA-256). Settings written by the app remain readable by the old pages. Check the live site again after the 10-minute Pages cache window.

Roll back when a live check or a device checklist item fails in a way that stops a console from being used.

## Device checklist

Run on the live site after the release merge (it does not gate the merge), on the iPad and the ONN 8-inch tablet, each as the installed app and as a browser tab: four columns per item. Record each result as **pass**, **fail** or **unverified** (not run); emulation is never recorded as a device result. Prepare beforehand: before the release, open the installed app and a tab on each device, reach **Offline ready** and change one setting (for example a Helm key binding or the sound switch).

- [ ] D1 Update from the previous install: open the app, wait for Offline ready, tap Update; it reopens as the single app with the same icon.
- [ ] D2 The setting changed before the release is still set.
- [ ] D3 One old address (https://johnnydevcraft.github.io/ShipSimDemo/Helm/) opens Helm in the app.
- [ ] D4 Offline: turn on airplane mode, close the app completely, reopen it; the picker opens, and Helm, View Screen and Fighter open with their 3D models and sound.
- [ ] D5 Switching stations from the picker and from Quick switch reloads nothing (on Android, the installed app stays fullscreen).

## Old addresses

Generated from `demo-app/pwa/inventory.json`, like the redirect pages and the app's routes (`tests/release/release-readme.test.cjs` checks all three agree). Each old address also works as `<address>index.html` and without its trailing slash, and keeps its query.

| Old address | Opens | Station |
|---|---|---|
| `/ShipSimDemo/` | `/ShipSimDemo/app/` | Station picker |
| `/ShipSimDemo/Command/` | `/ShipSimDemo/app/#/command` | Command Control |
| `/ShipSimDemo/ViewScreen/` | `/ShipSimDemo/app/#/viewscreen` | View Screen |
| `/ShipSimDemo/Communications/` | `/ShipSimDemo/app/#/communications` | Communications |
| `/ShipSimDemo/Reactor/` | `/ShipSimDemo/app/#/reactor` | Reactor Control |
| `/ShipSimDemo/Battery/` | `/ShipSimDemo/app/#/battery` | Battery Control |
| `/ShipSimDemo/PowerDistribution/` | `/ShipSimDemo/app/#/powerdistribution` | Power Distribution |
| `/ShipSimDemo/LifeSupport/` | `/ShipSimDemo/app/#/lifesupport` | Life Support Control |
| `/ShipSimDemo/DotBay/` | `/ShipSimDemo/app/#/dotbay` | DOT Bay Control |
| `/ShipSimDemo/Docking/` | `/ShipSimDemo/app/#/docking` | Docking Control |
| `/ShipSimDemo/WarpField/` | `/ShipSimDemo/app/#/warpfield` | Warp Field Control |
| `/ShipSimDemo/Science/` | `/ShipSimDemo/app/#/science` | Science Console |
| `/ShipSimDemo/Transporter/` | `/ShipSimDemo/app/#/transporter` | Transporter Control |
| `/ShipSimDemo/CargoBay/` | `/ShipSimDemo/app/#/cargobay` | Cargo Bay |
| `/ShipSimDemo/TractorBeam/` | `/ShipSimDemo/app/#/tractorbeam` | Tractor Beam Control |
| `/ShipSimDemo/TacticalOfficer/` | `/ShipSimDemo/app/#/tacticalofficer` | Tactical Officer Control |
| `/ShipSimDemo/Shields/` | `/ShipSimDemo/app/#/shields` | Shield System Control |
| `/ShipSimDemo/TorpedoAssembly/` | `/ShipSimDemo/app/#/torpedoassembly` | Torpedo Assembly |
| `/ShipSimDemo/TorpedoLaunch/` | `/ShipSimDemo/app/#/torpedolaunch` | Torpedo Launch Control |
| `/ShipSimDemo/PhaseCannon/` | `/ShipSimDemo/app/#/phasecannon` | Phase Cannon · EPW |
| `/ShipSimDemo/PhaserArray/` | `/ShipSimDemo/app/#/phaserarray` | Phaser Array · EBW |
| `/ShipSimDemo/Helm/` | `/ShipSimDemo/app/#/helm` | Helm Control |
| `/ShipSimDemo/Navigation/` | `/ShipSimDemo/app/#/navigation` | Navigation Control |
| `/ShipSimDemo/Fighter/` | `/ShipSimDemo/app/#/fighter` | Fighter Control |
| `/ShipSimDemo/Weapons/` | `/ShipSimDemo/app/#/tacticalofficer` | Tactical Officer Control (Weapons/ was its old build) |

## Helm and Navigation

Helm Control flies the ship; Navigation Control sets destinations. They share one stand-in navigation computer through the browser's `localStorage`, so a destination set on Navigation Control appears on Helm Control, in the same app or in another tab. See `Helm/README.md` and `Navigation/README.md`.

## Tests

```sh
node tests/run-unit.cjs             # every Node unit test (npm test)
node tests/run-e2e.cjs [names...]   # every browser test, or those whose file names match (npm run test:e2e); E2E_ALL=1 adds the slow PWA journeys
node --test tests/*.test.cjs        # navigation computer, world and widget rules
node tests/helm-map.cjs             # Helm scanner maps
node tests/helm-destination.cjs     # Helm's Selected Destination widget
node tests/helm-flight.cjs          # align, charge, engage and exit warp; Track, Quick Jump, keyboard commands
node tests/helm-layout.cjs          # Helm fits iPad portrait/landscape through 4K
node tests/navigation-control.cjs   # Navigation Control
node tests/navigation-layout.cjs    # Navigation fits iPad portrait/landscape through 4K
node tests/reactor-control.cjs      # Reactor Control
node tests/reactor-layout.cjs       # Reactor fits iPad landscape through 4K
node tests/battery-control.cjs      # Battery Control
node tests/battery-layout.cjs       # Battery fits iPad landscape through 4K
node tests/power-distribution.cjs   # Power Distribution
node tests/power-distribution-layout.cjs  # Power Distribution fits iPad landscape through 4K
node tests/torpedo-assembly.cjs     # Torpedo Assembly Control
node tests/torpedo-assembly-layout.cjs  # Torpedo Assembly fits iPad landscape through 4K
node tests/torpedo-launch.cjs       # Torpedo Launch Control
node tests/torpedo-launch-layout.cjs    # Torpedo Launch fits iPad landscape through 4K
node tests/energy-weapons.cjs       # EPW and EBW Control
node tests/energy-weapons-layout.cjs    # EPW and EBW fit iPad landscape through 4K
node tests/communications.cjs       # Communications Control
node tests/communications-layout.cjs    # Communications fits iPad landscape through 4K
node tests/transporter-control.cjs  # Transporter Control
node tests/transporter-layout.cjs   # Transporter fits iPad landscape through 4K
node tests/cargo-bay.cjs            # Cargo Bay
node tests/cargo-bay-layout.cjs     # Cargo Bay fits iPad landscape through 4K
node tests/shield-control.cjs       # Shield System Control
node tests/shield-layout.cjs        # Shield System Control fits iPad landscape through 4K
node tests/tractor-beam.cjs         # Tractor Beam Control
node tests/tractor-beam-layout.cjs  # Tractor Beam Control fits iPad landscape through 4K
node tests/warp-field.cjs           # Warp Field Control
node tests/warp-field-layout.cjs    # Warp Field Control fits iPad landscape through 4K
node tests/fighter-control.cjs      # Fighter Control
node tests/fighter-layout.cjs       # Fighter Control fits iPad landscape through 4K
node tests/command-control.cjs      # Command Control
node tests/command-layout.cjs       # Command Control fits phones from 360×640 to 430×932
node tests/legacy-urls.cjs          # every old address lands on its station; the root on the picker; Weapons/ on Tactical Officer
node tests/single-app.cjs           # one document: a full tour loads nothing, Back, closed consoles paused, Helm flies on, Reset demo, linked consoles
node tests/quick-switch.cjs         # the menu's quick switch (divisions, overlay, every page)
node --test tests/fullscreen-wiring.test.cjs  # every console loads the menu's fullscreen script (the app's own version)
VIEWPORTS=960x600,1280x800 node tests/fullscreen-menu.cjs  # Enter/Exit Fullscreen in every menu: one tap, Back, refusal, no API, stays on across a quick switch
node tests/demo-combat.cjs          # every menu's Critical damage: components' critical effects and station shields, shared by every tab
node tests/weapons-fire.cjs         # the demo's combat: the engagement on the weapon scopes, Fighter and the View Screen; Helm's and Navigation's enemy ship
VIEWPORTS=960x600,1280x800,1180x820,1024x768 node tests/pwa-journeys.cjs  # the installable app: picker → every demo → back, reload, unknown /app/ address
VIEWPORTS=960x600,1280x800 node tests/pwa-back-control.cjs  # ‹ Stations on every console; links stay in the window; app windows (standalone, fullscreen)
node tests/pwa-installability.cjs   # /app/ installable and fullscreen, demos and the public root are not
node tests/pwa-offline.cjs          # full preload, then a cold start with no server (Chromium)
node tests/pwa-update.cjs           # a new deployment: Update, only changed files download
node tests/pwa-linked-state.cjs     # destination, camera and zoom, critical damage across a switch and a relaunch
node tests/pwa-helm-viewscreen.cjs  # Helm → View Screen in one window
node tests/pwa-dotbay-command.cjs   # DOT Bay → Command in one window
VIEWPORTS=960x600,1280x800 node tests/pwa-tablet-fit.cjs  # report: which demos fit each size, controls under Android's swiped-in bars
FIT_STRICT=1 VIEWPORTS=960x600,1280x800 node tests/pwa-tablet-fit.cjs  # the same, failing on any demo that does not fit
STATION_BOX=1366x1024 INSETS=32,0,20,0 FIT_STRICT=1 VIEWPORTS=1366x992 node tests/pwa-tablet-fit.cjs  # the iPad Home Screen app (WI-147), emulated
BASELINE=compare FIT_STRICT=1 VIEWPORTS=960x600,1280x800,1180x820,1920x1080 node tests/pwa-tablet-fit.cjs  # browser geometry unchanged
node tests/station-viewport.cjs     # geometry follows the station box through resize, rotation, back/reopen, quick switch
```

The browser tests serve this folder themselves under `/ShipSimDemo` (as GitHub Pages does; `DEMO_MOUNT` changes it) and run in Chromium and WebKit. An old console address in a test (`open('/Battery/')`) opens its route in the app (`/app/#/battery`) and waits until the console has started; service workers are blocked unless a test asks for them. The real app-window cases in `pwa-back-control.cjs` open headful Chromium windows (`STANDALONE=0` skips them). Set `ENGINES=chromium` to run one engine, `PLAYWRIGHT_MODULE` to use another Playwright installation, and `DEMO_BASE` to test an already running server.

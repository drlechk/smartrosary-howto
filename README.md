# SmartRosary How-to Pages

Interactive, multilingual instructional pages for SmartRosary device usage. The pages reuse the SmartRosary mockup assets to explain power, charging, navigation, and praying workflows.

[Open website](https://drlechk.github.io/smartrosary-howto/)

<a href="https://buymeacoffee.com/drlechk"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy me a coffee" width="180"></a>

The [voice chapter](https://drlechk.github.io/smartrosary-howto/howto/guide.html#voice) explains how to add or change a voice over Bluetooth independently of the menu language. Only models with speech output show these instructions. Keep the installation steps aligned with the web installer.

The [Smart Rosary MCP repository](https://github.com/drlechk/smartrosary-mcp) owns the skill, its icons and the ZIP download. Link both archives directly to GitHub Releases. Run `npm ci`, `npm run build` and `npm test` to verify the guide ships no skill copy.

The Smart Rosary logo opens the [product home page](https://drlechk.github.io/smartrosary/).

## Dashboard help

The device manual and dashboard guide share the welcome and transfer screenshots. Capture the full-screen Connect button before pairing and the progress bar during a simulated history read. The dashboard opens only after synchronization. Italian and Latin use the English dashboard with localized explanations.

The [dashboard guide](https://drlechk.github.io/smartrosary-howto/howto/dashboard.html?lang=en) is a separate, searchable manual for the seven dashboard sections. The dashboard question mark opens it in a new tab so the current connection remains available. Its chapter fragments match the dashboard section IDs. Use `?lang=de&device=esp32-s3-touch-amoled-1-8-portrait#historyTitle` to open the corresponding History instructions. Keep `dashboardChapters` in `src/manual.ts` aligned with dashboard navigation.

## Device manual

The [First steps chapter](https://drlechk.github.io/smartrosary-howto/howto/guide.html?lang=en#intro) links directly to the animated power lesson. The link keeps the selected language, model and orientation. The device QR screen is available in troubleshooting.

The book in the tutorial header opens the [device manual](https://drlechk.github.io/smartrosary-howto/howto/guide.html?lang=en). Choose the C3, round S3, or portrait or landscape 1.8-inch S3. Share a chapter with the language, hardware ID and fragment in its URL. The four interactive tutorials remain available, including keyboard navigation and a direct screen picker.

- Edit navigation and the searchable manual in TypeScript under `src/`. All eight tutorial languages (DE, EN, PL, ES, FR, IT, PT and LA) use the same chapter structure and translated device-specific instructions.
- Device images in `howto/screens/` are illustrative captures of local previews for firmware 2.31 (3b7e56b), including simulated sound and prayer states. USB and Bluetooth use the native 2.30 LVGL dialogs on black backgrounds at each panel resolution, including 466 × 466 on the round AMOLED. The dashboard shares the portrait renders for both transports. The ESP32-C3 guide only shows Bluetooth. Different display outlines illustrate orientation. They are not native hardware captures. Refresh previews and check button behavior against firmware when updating.
- The landing page reads the portrait tour directly from `howto/screens/<language>/portrait/` in de, en, es, fr, pl and pt. Include the active prayer views `decade.webp` and `peace.webp` when refreshing these screens. Review each view against the firmware and publish the guide before the installer manifest. The same 368 × 448 OLED images serve both site themes.
- Browser screenshots use example data. Every language has its own image set. When a web tool does not support a language, a localized caption explains the controls on a capture of the English interface. Review images for private information before committing new captures.

In the interactive lessons, `src/connectors.ts` routes horizontal and vertical guides. The charging lesson approaches the battery from the side with clearance around the power button.

## What is in this repository

- `index.html` - redirect to the first how-to page.
- `howto/010_onoff.html` - power on/off tutorial.
- `howto/011_charging.html` - charging tutorial.
- `howto/020_nav.html` - device navigation tutorial.
- `howto/030_praying.html` - praying tutorial.
- `howto/howto-i18n.js` - shared multilingual tutorial copy.
- `howto/deploy-footer.js` - deploy timestamp footer.
- `smartrosary-mockup.js`, `styles.css`, `asset-data.js`, and `bg/` - mockup UI and visual assets.
- `lang/`, `smartrosary-language-fixtures.js`, and `intentions/` - copied preview fixtures used by static tutorial screens.

## Local development

Serve the repository locally:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000/howto/010_onoff.html`.

## Deployment

GitHub Pages deployment is configured in `.github/workflows/deploy.yml`. Pushing to `main` builds and tests the site with npm, publishes only the generated dist directory and includes an ISO deployment
timestamp into each page's `smartrosary-deployed-at` metadata. The shared
`howto/deploy-footer.js` renders that value once as a localized label and semantic
`time` element, styled by `styles.css`. Local previews without this metadata use
the file modification time. The footer stays in document flow so it does not
cover tutorial controls on small screens.

## Fixture refresh notes

- Refresh `lang/*.js` and `smartrosary-language-fixtures.js` from `smartrosary-language` when canonical language strings change.
- Refresh `intentions/*.js` from `smartrosary-intentions` when canonical intention previews change.
- Keep layout checks in mind after copy updates, especially for longer translations in compact tutorial panels.

## Chaplet of Peace views

The public landing page's Instructions link opens these tutorials. Navigation
keeps the prayer selection at "-" (no mystery) and has no prayer selector.
Peace average and total durations and white set/history segments remain separate
from Divine Mercy. The parts I–V chart remains for ordinary rosary mysteries.
The Praying walkthrough includes the 22-bead Peace layout in five steps after the
original rosary example, covering selection, Creed, seven groups, final invocation,
and completion, in all tutorial languages.

Use the painted Mary of Međugorje wallpaper (`medjugorje.png`) for every
Peace Chaplet preview. The wallpaper named `peace.png` is the separate
Prince of Peace artwork. Capture `praying11` through `praying14` and
`peace` for all four layouts and eight languages. Keep the selection screen
`praying10` on its ordinary menu background. Regenerate the offline mockups,
the landing page's portrait tour and the six car displays from the same
source artwork.

`howto/peace-preview.js` shares the Peace geometry and prayer text between the two
guides. Device labels come from `lang/*.js`; explanations belong in `howto/lang/*.js`.
`data/stats.js` and `data/history.js` are copied from the mockups: they include three
illustrative seven-minute Peace completions, one with an intention, on the final
sample day. The navigation history starts in the last recorded week's Sunday-based
bucket so these examples stay visible independently of the current date.

## Mystery title badges

`mystery-title.js` and `styles.css` render the firmware's rounded title badges:
blue for Joyful, yellow for Luminous, red for Sorrowful, green for Glorious,
brown for Divine Mercy, and white with black text for Peace. Other titles use
white text. The colored fill and border use 70% opacity. Standalone generic
mystery labels are omitted; Peace uses the localized short `l068` label.
Empty titles hide the badge. Keep the helper and styling synchronized between
the mockups and how-to repositories.

## Validation

Check each tutorial page in a browser after content, layout, or fixture changes. Run the automated checks described under Web release.

## Web release

Use Node.js 22 or newer and npm.

```sh
npm ci
npm run build
npm test
python3 -m http.server 8080 --directory dist
```

Edit the TypeScript in `src/` and run `npm run compile` to refresh the checked-in browser entry for direct source hosting. The build checks that it matches and stages only public assets in `dist/`. The workflow runs on main pushes, v-prefixed tags, published releases and manual dispatch. GitHub Pages publishes the generated site.

## License and credits

Credit **SmartRosary and its contributors**. Noncommercial forks and changes are permitted with attribution. See [LICENSE](LICENSE) and [third-party credits and dependencies](README-LICENSES.md).

## Device profiles

Select the board and display orientation above the tutorial or in the simulator controls. Only an explicit `?device=` link overrides the portrait default. Round units are limited test devices. The default preview is the Waveshare ESP32-S3 Touch AMOLED 1.8 V2 in portrait mode. Its firmware targets end in `-1-8-portrait` (368 × 448) or `-1-8-landscape` (448 × 368). Changing the preview does not rotate or reflash a device.

On audio-capable S3 profiles, move from the individual mystery selector down to Voice and then Autoplay (swipe up twice). On fresh settings in the upcoming firmware, speech starts disabled with its volume at 90%. Autoplay and alternating prayer have independent switches. The second tile under the rosary controls the bell with a separate volume starting at 25%. The C3 keeps its vibration switch there. The preview simulates the controls without playing audio. When refreshing the manual, capture `audio.webp`, `auto.webp` and `bell.webp` from these three tiles for each language and S3 shape. Check them against `lv_settings.cpp` and `lv_screens.cpp`. Listen to the samples on the [audio page](https://drlechk.github.io/smartrosary-audio/) and use the installer to transfer a compatible package. The C3 has no speech controls.

## Initial setup and clock

The `#installation` and `#clock` chapters follow the active model. Keep `src/installation.ts` aligned with the separate web installer. Refresh the guided/direct choice, guided audio samples, four USB form examples and the startup warning in each language when firmware or controls change. The Latin edition uses annotated English installer screens. The Companion app attempts RTC synchronization on connection when supported. Review affected records separately in the history editor.

### Manual image updates

The lessons use the painted Fátima wallpaper at 60% opacity, matching the mockup. The manual starts with the screen off, using the same black surface (`howto/screens/power-off.svg`) in every frame and enlarged view. Power and charging show the fixed deep-blue Marian emblem for the two-second boot phase. Keep the four splash PNGs in `bg/` aligned with the firmware assets. Inactive beads use opaque fills. Capture the display area alone, without connector lines, glass or case. The manual uses the same case styles as the lessons in thumbnails and zoom. Round hardware shares the round display examples. Use `amoled175/` for the S3-specific Overview, Settings, Wallpaper and editor captures. Keep the two 1.8-inch orientations in `portrait/` and `landscape/`.

Use anonymous example records, a populated history period and the integrated dashboard editors for web captures. Check the scheduler switch against Settings. Use solid black (#000000) behind menus, thumbnails and intentions on all four display layouts. Keep the colored cards, controls and prayer artwork. Export these backgrounds in the images so no runtime filter is needed. The dashboard live view has a neutral screen background. The wallpaper preview uses the matching Fátima file. For Italian and Latin, retain localized captions on English interfaces.

## Quick Start and Companion

Quick Start groups installation, power, charging, navigation and prayer. The same destinations are available in the mobile menu. Keep the initial theme script before external stylesheets on all pages, including the redirect. It reads the shared `dashboard-theme` preference. The lessons finish drawing before the loading screen clears.

The [Companion guide](howto/companion.html?lang=en) uses the manual search, chapter links and image zoom. For example, use `?lang=de#pairing` for Bluetooth pairing. Keep the screen labels in `src/companion.ts` aligned with Flutter. Each of the 25 views under `howto/companion/` uses anonymous sample data, seven app languages and both themes. The Latin guide uses English app screens. The Companion download gallery shares 17 views in six languages, including the 24-image SD package on devices with opening pictures.

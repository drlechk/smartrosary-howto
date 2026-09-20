# SmartRosary How-to Pages

Interactive, multilingual instructional pages for SmartRosary device usage. The pages reuse the SmartRosary mockup assets to explain power, charging, navigation, and praying workflows.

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

There is no package install or build step documented. Serve the repository locally:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000/howto/010_onoff.html`.

## Deployment

GitHub Pages deployment is configured in `.github/workflows/deploy.yml`. Pushing to `main` deploys the static repository content and injects an ISO deployment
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

The public landing page's Instructions link opens these tutorials. In Navigation,
use the prayer selector to preview Chaplet of Peace in the Mysteries and Rosary
views. Its 22-bead layout, average and total durations, and white set/history
segments are separate from Divine Mercy. The parts I–V chart remains for ordinary
rosary mysteries. The Praying walkthrough includes five Peace steps after the
original rosary example, covering selection, Creed, seven groups, final invocation,
and completion, in all tutorial languages.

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

Check each tutorial page in a browser after content, layout, or fixture changes. There is no automated test command documented for this repository.

## License

This repository is licensed under the PolyForm Noncommercial License 1.0.0. See `LICENSE`.

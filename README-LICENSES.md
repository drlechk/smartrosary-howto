# Credits and dependencies

Credit **SmartRosary and its contributors** when using this project.
The [SmartRosary Noncommercial Attribution License 1.0](LICENSE) permits noncommercial use, forks, modification and sharing with attribution. Keep the notices and mark changes. Commercial use is prohibited.

## Components and external services

The device simulation uses local Montserrat Latin and Latin Extended subsets via Fontsource ([SIL OFL](design/Montserrat-LICENSE.txt)) and SmartRosary mockup assets, localization fixtures and sample data. The local SVG export helper is included with the project.

The project license applies only to original material for which the contributors can grant rights. Third-party components, embedded art, fonts, model outputs and separately licensed files retain their original terms. This inventory does not grant rights to them.

## Web toolchain

Manrope is served locally under the [SIL Open Font License](design/Manrope-LICENSE.txt). TypeScript checks the new browser entry points. esbuild compiles them. [package.json](package.json) lists direct packages and [package-lock.json](package-lock.json) pins the dependency graph.

| Direct npm package | Version | Declared license |
| --- | --- | --- |
| [esbuild](https://www.npmjs.com/package/esbuild) | 0.25.12 | MIT |
| [typescript](https://www.npmjs.com/package/typescript) | 5.9.3 | Apache-2.0 |

## Rectangular wallpapers

The five presets under `bg/portrait` and `bg/landscape` come from [SmartRosary Wallpaper](https://github.com/drlechk/smartrosary-wallpaper) by drlechk. The original 368 × 448 and 448 × 368 PNGs retain the source project's attribution and non-commercial license.

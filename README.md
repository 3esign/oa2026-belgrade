# Heritage in Dispute — five sites in Belgrade

A field companion to the OA2026 International Workshop “Heritage Conservation and Modern Adaptations” (Belgrade, 2–7 December 2026). It presents the five workshop sites, the context in which they are being discussed, and the workshop’s method, with dated sources and a list of what could not be confirmed.

Sites: Topovske šupe · Generalštab · Hipodrom · Stara šećerana · Hala 1 (Belgrade Fair).

## Structure

```
content/          text of the site (plain JavaScript objects)
  sites/*.js      one file per site
  pages.js        home, context, workshop, sources and credits
  photos.json     photo authors, licences and source pages
src/assets/       stylesheet, map script, fonts, images, Leaflet
build.js          generator, no dependencies
tools/check.js    checks links, anchors, alt text and private strings
tools/serve.js    local preview server
docs/             generated site, served by GitHub Pages
```

## Edit and rebuild

Requires Node.js 18 or newer. There is nothing to install.

```
node build.js                 # writes docs/
node tools/check.js           # offline checks
node tools/check.js --links   # also requests every external link
node tools/serve.js           # preview at http://127.0.0.1:8642/
```

Edit the files in `content/`, rebuild, and commit both the source and `docs/`. GitHub Pages serves the `docs/` folder of the `main` branch.

When a fact changes, update the text, its source and the `CHECKED` date in `build.js`.

## Sources and limits

The research was assembled with AI assistance from public sources on 2 December 2026. On 3 December 2026 every page was aligned with the site dossiers of the companion studio (https://3esign.github.io/oa2026-studio/), whose claims were checked against opened sources in five rounds. Two of the five situations are changing week by week. Each site page has a “Not confirmed” section; read it before citing anything.

## Credits and licences

- Photographs: Wikimedia Commons, each under its own Creative Commons licence. Authors, licences and source pages are listed in `content/photos.json` and on the site’s credits page. Photographs under CC BY-SA remain under that licence.
- Map: © OpenStreetMap contributors (ODbL); Leaflet 1.9.4 (BSD 2-Clause, licence in `src/assets/vendor/leaflet/`).
- Typefaces: Fraunces and Inter (SIL Open Font Licence 1.1).
- Workshop framework, questions and programme: Hyun Soo Kim, Jeju National University.
- Text and code: Semir Poturak, Union Nikola Tesla University.

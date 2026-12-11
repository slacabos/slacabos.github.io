# slacabos.github.io

Showcase, support and privacy pages for my App Store apps, served by GitHub Pages at https://slacabos.github.io.

Plain HTML and CSS, no build step: edit a file, push to `main`, and Pages publishes it in a minute or so.

| Page | URL |
| --- | --- |
| Home (list of apps) | https://slacabos.github.io/ |
| Dart-Arsed (marketing + support) | https://slacabos.github.io/dart-arsed/ |
| Dart-Arsed privacy policy | https://slacabos.github.io/dart-arsed/privacy/ |
| Website privacy | https://slacabos.github.io/privacy/ |

## Adding an app

1. Copy `dart-arsed/` to a new folder named after the app (lowercase, dashes).
2. Replace `icon.png` (256 px) and the text in `index.html` and `privacy/index.html`.
3. Add a card for it to the list in `/index.html`.

Don't turn on GitHub Pages for a repo with the same name as an app folder here: a project site at `slacabos.github.io/<repo>` would take over that folder's URLs.

## Preview locally

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000.

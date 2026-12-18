# slacabos.github.io

Showcase, support and privacy pages for my App Store apps, served by GitHub Pages at https://slacabos.github.io.

Plain HTML and CSS, no build step: edit a file, push to `main`, and Pages publishes it in a minute or so.

| Page | URL |
| --- | --- |
| Home (list of apps) | https://slacabos.github.io/ |
| Selas | https://slacabos.github.io/selas/ |
| Selas privacy | https://slacabos.github.io/selas/privacy/ |
| Dart-Arsed (marketing + support) | https://slacabos.github.io/dart-arsed/ |
| Dart-Arsed privacy policy | https://slacabos.github.io/dart-arsed/privacy/ |
| Website privacy | https://slacabos.github.io/privacy/ |

## Adding an app

The home page, privacy pages and 404 share the plain `/style.css`, so every app sits on them equally. Each app's own page has its own stylesheet in its folder (Dart-Arsed: `dart-arsed/dart.css`) in that app's look.

1. Make a folder named after the app (lowercase, dashes) with `index.html` (about + `#support`), its own stylesheet, `icon.png` (256 px) and `shots/`.
2. Copy `dart-arsed/privacy/index.html` to `<app>/privacy/index.html` and rewrite it for what that app actually does with data.
3. Add a `<section class="app">` for it on `/index.html`.
4. Add a link to it in the `<header class="top">` nav of every shared page (`index.html`, `404.html`, `privacy/index.html` and each app's `privacy/index.html`).

After changing a stylesheet, bump the `?v=` number on its `<link>` in every page, so browsers don't pair new pages with a cached old stylesheet.

Don't turn on GitHub Pages for a repo with the same name as an app folder here: a project site at `slacabos.github.io/<repo>` would take over that folder's URLs.

## Preview locally

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000.

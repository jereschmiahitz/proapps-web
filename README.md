# proapps-web

Marketing websites for ProApps and its apps. One repository, one folder per site.

| Folder | Website | What it is |
|---|---|---|
| `sites/proapps/` | proapps.work | The company site (ProApps LLC and all its apps) |
| `sites/protrade/` | protrade.work | ProTrade's marketing site: features, pricing, tutorials, support |
| `shared/` | — | Styles, fonts, logos and pieces both sites use |

The ProTrade app itself lives in a separate repository and runs at app.protrade.work.
These sites only link to it (Log in, Sign up).

## Trying a site on your computer

```
sh scripts/build.sh protrade
python3 -m http.server -d dist/protrade 8080   # then open http://localhost:8080
```

The build copies `sites/<name>/` and `shared/` (served at `/shared/`) into `dist/<name>/`. No npm, no frameworks:
plain HTML, CSS and a little JavaScript.

## Deploying (Cloudflare Pages, like the app)

Step by step for protrade.work, incl. moving the domain's DNS to Cloudflare: [docs/hosting-protrade-site.md](docs/hosting-protrade-site.md).
For proapps.work (incl. hello@proapps.work email forwarding): [docs/hosting-proapps-site.md](docs/hosting-proapps-site.md).

One Pages project per site, connected to this repository:

| Setting | protrade.work | proapps.work |
|---|---|---|
| Pages project | `protrade-site` | `proapps-site` |
| Production branch | `main` | `main` |
| Build command | `sh scripts/build.sh protrade` | `sh scripts/build.sh proapps` |
| Build output directory | `dist/protrade` | `dist/proapps` |
| Root directory | (leave empty: the repository root) | (leave empty) |
| Build watch paths | `sites/protrade/*`, `shared/*`, `scripts/*` | `sites/proapps/*`, `shared/*`, `scripts/*` |

`sites/<name>/_headers` sets the security headers (only the site's own files may load) and caching.

## ProApps page

`sites/proapps/index.html`: one dark page (mockup C, 5 Dec): hero, facts, Our apps (ProTrade + TenantPro with its orange logo
"Coming soon"), About, Contact (hello@proapps.work), `404.html`. Uses the ProTrade mark as the logo. Pictures in
`sites/proapps/img/` are copies of ProTrade's (`desk-home`, `desk-money`, `estimate`, `snow`).

## ProTrade pages

`index.html` (home), `features.html` (`/features`), `pricing.html` (`/pricing`), `guides/index.html` (`/guides/`) and one
file per guide in `guides/` (`/guides/run-a-storm`…), `404.html`. Cloudflare Pages serves
`features.html` at `/features`. The menu and footer are copied into each page: change them in every page.
Prices and plan contents come from the app (its CLAUDE.md and `PLANS`); update every page when they change.

## Where the ProTrade pictures come from

`sites/protrade/img/` holds screenshots of the app's demo (`app.protrade.work/#demo`):
- phone screens (390px wide phone, saved 600px wide WebP): estimate and snow are the app's own Welcome pictures
  (`public/welcome/` in the app repository); routes, portal and assistant were taken the same way.
- computer screens `desk-*.webp` (1440 x 900 window, saved 1440 wide): home, money (Finances), calendar, team, leads,
  routes, analytics, inventory. The route map is hidden in the routes pictures (it needs MapTiler, which only
  answers the app's own address).
- messages (phone) shows the chat list.
- `img/guides/<guide>-<step>.webp`: one phone screenshot per guide step, taken by walking through the step in the demo.
Take new ones whenever those app screens change.

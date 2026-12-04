# proapps-web

Marketing websites for ProApps and its apps. One repository, one folder per site.

| Folder | Website | What it is |
|---|---|---|
| `sites/proapps/` | proapps.work | The company site (ProApps LLC and all its apps) |
| `sites/protrade/` | protrade.work | ProTrade's marketing site: features, pricing, tutorials, support |
| `shared/` | — | Styles, fonts, logos and pieces both sites use |

The ProTrade app itself lives in a separate repository and runs at app.protrade.work.
These sites only link to it (Log in, Sign up).

## Deploying

Each site deploys on its own (planned: Cloudflare Pages, like the app). In the host, make one
project per site and set its root folder to `sites/<name>/`. A change to one site's folder
only rebuilds that site; a change to `shared/` rebuilds both.

# Putting proapps.work online (Cloudflare Pages, about 30 minutes)

The company website lives in this repository (`sites/proapps/`). These steps put it online at
**https://proapps.work** (and **www.proapps.work**), the same way as protrade.work.

proapps.work is newly bought at Namecheap and nothing is set up on it yet (it shows Namecheap's parking page,
and Namecheap has turned on its free email forwarding with no addresses). So there's nothing to keep: no
screenshots, no records to copy. Namecheap stays the place you own and renew the domain.

Have open: **dash.cloudflare.com** (same account as the app and protrade.work) and **Namecheap**.

## A. Add proapps.work to Cloudflare (5 min)

1. Cloudflare dashboard home: **Add a domain** (or **Add** → **Connect a domain**).
2. Type `proapps.work`. Choose **Quick scan for DNS records**. Continue. Pick the **Free** plan.
3. Cloudflare shows the records it found. **Delete all of them**: they're Namecheap's parking page
   (an `A` record to `192.64.119.226`, maybe a `www` CNAME to `parkingpage.namecheap.com`) and its email
   forwarding (5 `MX` records `eforward1…5.registrar-servers.com` and a `TXT` starting
   `v=spf1 include:spf.efwd.registrar-servers.com`). Steps C and D add the right ones.
4. Continue. Cloudflare shows **two nameservers**. Keep this page open.

## B. Switch Namecheap to Cloudflare's nameservers (3 min, then wait)

1. Namecheap: **Domain List**, **Manage** next to proapps.work, **Domain** tab.
2. **Nameservers**: change **Namecheap BasicDNS** to **Custom DNS**, type the two Cloudflare nameservers,
   save with the green check.
3. Back in Cloudflare, **Check nameservers now**. It usually turns **Active** within an hour (Cloudflare emails you).

## C. Connect the website (10 min)

1. Cloudflare: **Workers & Pages** → **Create** → **Pages** tab → **Import an existing Git repository**.
2. **GitHub** → **proapps-web** → **Begin setup**:
   - **Project name:** `proapps-site`
   - **Production branch:** `main`
   - **Framework preset:** None
   - **Build command:** `sh scripts/build.sh proapps`
   - **Build output directory:** `dist/proapps`
   - **Root directory:** leave empty
3. **Save and Deploy**. After about a minute: **Success**. The `….pages.dev` link shows the ProApps homepage.
4. Project **Settings** → **Builds** → **Build watch paths**, **Include**:
   ```
   sites/proapps/*
   shared/*
   scripts/*
   ```
   (ProTrade site changes then don't rebuild this one.) Leave **Preview branches** on **All** if you want a
   preview link for every change before it goes live, or **None** to save builds.
5. Once step B says **Active**: project **Custom domains** → **Set up a custom domain** → `proapps.work` →
   **Activate domain**. Then add `www.proapps.work` the same way. Cloudflare adds both records itself.

## D. Email: hello@proapps.work (5 min)

The site shows **hello@proapps.work**. Cloudflare Email Routing (free) forwards it to an inbox you already
read, for example info@protrade.work. You can't send *from* hello@ this way; reply from your own inbox.
(If you later want a real proapps.work mailbox, use Namecheap Private Email instead and skip this step:
the two can't be used together.)

1. Cloudflare → proapps.work → **Email** → **Email Routing** → **Get started**.
2. **Custom address:** `hello`, **Action:** Send to an email, **Destination:** your inbox
   (e.g. `info@protrade.work`). Save.
3. Cloudflare emails that inbox a link: **Verify email address**.
4. **Add records and enable**: yes. (If an old Namecheap `MX` or `v=spf1` record is in the way, delete it and try again.)
5. Optional: **Catch-all address** → Send to the same inbox, so any@proapps.work arrives too.

## E. Check

1. Open **https://proapps.work** on your phone and computer: the dark ProApps homepage.
2. Open **www.proapps.work**: the same site.
3. Send a test email to hello@proapps.work from another account; it should arrive in your inbox.
4. Tell me, and I'll check the security settings from here.

protrade.work, app.protrade.work and their email aren't touched by any of this.

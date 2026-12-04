# Putting protrade.work online (Cloudflare Pages, about 45 minutes)

The marketing website lives in this repository (`sites/protrade/`). These steps put it online at
**https://protrade.work** (and **www.protrade.work**, which forwards to it). The app at
app.protrade.work keeps working the whole time.

**Why the domain's DNS moves to Cloudflare:** Cloudflare can serve a bare domain like `protrade.work`
(no `app.` or `www.` in front) only when Cloudflare runs the domain's DNS. Namecheap stays the place you
*own* and renew the domain; only the "phone book" for it moves. Cloudflare copies your existing records,
so the app, Resend emails and the rest keep working.

Have open: **dash.cloudflare.com** (same account as the app) and **Namecheap**.

## A. Write down what's there now (3 min)

1. Namecheap: **Domain List**, **Manage** next to protrade.work, **Advanced DNS**.
2. Take a screenshot of the **Host Records** list and the **Mail Settings** section.
   You'll compare with it in step B4. Leave this tab open.

## B. Add protrade.work to Cloudflare (10 min)

1. Cloudflare dashboard home: **Add a domain** (or **Add** → **Connect a domain**).
2. Type `protrade.work`. Choose **Quick scan for DNS records**. Continue.
3. Pick the **Free** plan.
4. Cloudflare shows the records it found. Compare with your screenshot from A2. Make sure these are there
   (add any that are missing with **Add record**, copying from Namecheap):
   - the **CNAME** `app` → `protrade-a0a.pages.dev`
   - every **TXT** and **MX** record from Resend (names like `resend._domainkey`, `send`, `_dmarc`)
   - anything else you see at Namecheap except the URL redirect / parking records.
   For the TXT and MX records, the cloud icon is grey ("DNS only"); that's right. Leave `app` as it is.
5. **Don't** copy Namecheap's email forwarding records (MX `eforward1…5.registrar-servers.com` and a TXT
   starting `v=spf1 include:spf.efwd.registrar-servers.com`). If Cloudflare copied them, delete them with the
   trash icon. Step E replaces them.
6. Continue. Cloudflare shows **two nameservers** (like `ada.ns.cloudflare.com` and `bob.ns.cloudflare.com`).
   Keep this page open.

## C. Switch Namecheap to Cloudflare's nameservers (5 min, then wait)

1. Namecheap: **Domain List**, **Manage** next to protrade.work, **Domain** tab.
2. **Nameservers**: change **Namecheap BasicDNS** to **Custom DNS**.
3. Type the two Cloudflare nameservers from B6, one per line. Save with the green check.
4. Back in Cloudflare, click **Check nameservers now** (or **Done, check nameservers**).
   It usually turns **Active** within an hour (Cloudflare emails you). The app keeps working while you wait.

## D. Connect the website (10 min)

1. Cloudflare: **Workers & Pages** → **Create** → **Pages** tab → **Import an existing Git repository**.
2. **GitHub**. If it asks which repositories Cloudflare may see, add **`jereschmiahitz/proapps-web`**
   (keep `protrade` too). Select **proapps-web**, then **Begin setup**:
   - **Project name:** `protrade-site`
   - **Production branch:** `main`
   - **Framework preset:** None
   - **Build command:** `sh scripts/build.sh protrade`
   - **Build output directory:** `dist/protrade`
   - **Root directory:** leave empty
3. **Save and Deploy**. After about a minute it says **Success**. Click the `….pages.dev` link: you should see
   the ProTrade homepage.
4. Project **Settings** → **Builds**: **Preview branches** = **None**. **Build watch paths**, **Include**:
   ```
   sites/protrade/*
   shared/*
   scripts/*
   ```
   (Changes to the ProApps site or the docs then don't rebuild this one.)
5. Once step C says **Active**: project **Custom domains** → **Set up a custom domain** → `protrade.work` →
   **Activate domain**. Cloudflare adds the record itself. The certificate takes a few minutes.

## E. Keep support@protrade.work forwarding (5 min)

Namecheap's email forwarding stops once Cloudflare runs the DNS, so set the same thing up in Cloudflare
(free):

1. Cloudflare → protrade.work → **Email** → **Email Routing** → **Get started**.
2. **Custom address:** `support`, **Action:** Send to an email, **Destination:** your own inbox. Save.
3. Cloudflare emails your inbox a link: click **Verify email address**.
4. Cloudflare asks to **Add records and enable**: yes. (If it says an MX or SPF record is in the way, it's one
   of Namecheap's old forwarding records from B5: delete it and try again.)
5. Send a test email to support@protrade.work from another address. It should arrive in your inbox.

Resend keeps sending app emails from no-reply@protrade.work: its records live on `send` and
`resend._domainkey`, which Email Routing doesn't touch.

## F. Send www to the main address (5 min)

1. Cloudflare → protrade.work → **DNS** → **Add record**: Type `A`, Name `www`, IPv4 `192.0.2.1`,
   **Proxied** (orange cloud). Save. (That address is a placeholder; Cloudflare answers before it's used.)
2. Cloudflare dashboard (account level, left menu) → **Bulk Redirects** → **Create Bulk Redirect List**:
   name `www_to_apex`, content type **Redirect**. Add a URL redirect:
   - **Source URL:** `www.protrade.work`
   - **Target URL:** `https://protrade.work`
   - **Status:** 301
   - Edit parameters: tick **Preserve query string**, **Subpath matching**, **Preserve path suffix**,
     **Include subdomains**
3. **Create Bulk Redirect Rule**, choose the list `www_to_apex`, **Save and Deploy**.

## G. Check

1. Open **https://protrade.work** on your phone and computer: the homepage with the computer and phone pictures.
2. Open **www.protrade.work**: it should land on protrade.work.
3. Open **https://app.protrade.work**: the app works as before. Log in once to be sure.
4. Email support@protrade.work (step E5) and have the app send you something (e.g. Forgot my password) to
   check Resend.
5. Tell me, and I'll check the security settings from here.

**If something goes wrong with the app or email after step C:** in Namecheap set Nameservers back to
**Namecheap BasicDNS**; everything returns to how it was within an hour or so.

# Deploying to Hostinger (Node.js web app)

The site is a standard Next.js 16 app (`next build` + `next start`). It runs on any Node host; nothing in it needs Vercel.

## 1. Create the web app

1. hPanel > **Websites** > **Add website** > **Web app**.
2. Pick the domain (or a temporary domain to test first).
3. **Import your Git repository** > **Connect with GitHub** > choose `JS-Shahmeer/americanwebsiteco`, branch `main`.
4. **Build settings**:

| Setting | Value |
| --- | --- |
| Framework preset | Next.js |
| Node version | 22.x (20.x also works; Next.js 16 needs 20.9 or newer) |
| Package manager | npm |
| Build command | `npm run build` (must be this, not `next build`) |
| Start command (if asked) | `npm start` |
| Output directory (if asked) | `.next` |

`npm run build` runs `next build --webpack`. Hostinger's web app hosting blocks the local connections Turbopack (the default Next.js 16 bundler) uses for CSS, which fails with "Node.js worker processes could not connect to Turbopack". Webpack builds the same site without that.

`next start` listens on the `PORT` Hostinger provides, so no port setting is needed.

## 2. Environment variables

Add these in the build settings (or later under **Environment variables**), one `KEY=value` per line:

```
NEXT_PUBLIC_SITE_URL=https://americanwebsiteco.com
SMTP_HOST=smtp.hostinger.com
SMTP_PORT=465
SMTP_USER=contact@americanwebsiteco.com
SMTP_PASS=<Hostinger app password, pasted exactly as copied>
ENQUIRY_TO=contact@americanwebsiteco.com
```

Optional:

```
NEXT_PUBLIC_GA_ID=G-XXXXXXX            # Google Analytics 4
NEXT_PUBLIC_GSC_VERIFICATION=xxxxxxxx   # Google Search Console HTML-tag value
```

- `NEXT_PUBLIC_*` values are baked in at build time: redeploy after changing them.
- `SMTP_*` and `ENQUIRY_TO` are read at runtime: restart the app after changing them.
- `SMTP_USER` is also the From address. Hostinger rejects mail whose From differs from the signed-in mailbox, so keep them the same.
- If port 465 fails, try `SMTP_PORT=587`. Port 25 is blocked on Hostinger web hosting.

## 3. Check email

- Submit the form on `/contact`. It should say the message was sent and the email should arrive at `ENQUIRY_TO`, with Reply-To set to the visitor.
- If the form says email isn't set up yet, `SMTP_USER` or `SMTP_PASS` is missing (restart after adding them).
- With terminal access you can also run `npm run smtp:test`, which signs in and sends one test email.

## 4. Before go-live

- Point the domain's DNS to the web app in hPanel.
- Turn off the palette switcher (`paletteSwitcher` in `src/content/palettes.ts`).
- Replace PLACEHOLDER content (testimonials, stats, prices) marked in `src/content/`.

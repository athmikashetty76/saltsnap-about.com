# Saltsnap WordPress articles integration

This ZIP contains the complete updated `src` from your uploaded `src(4).zip`, plus this guide. Extract into the existing project root, replacing matching files. Preserve `public`, scripts, package.json, lockfile, and `.env.local` (including SMTP). Do not use the old static export config: your current Node.js config should have no `output: "export"`.

## Install

```cmd
cd /d D:\salt-snap
npm install sanitize-html server-only
npm install -D @types/sanitize-html
```

Append `WORDPRESS_URL=https://saltsnap.com` to `.env.local`. Do not delete SMTP variables. Add the same WordPress variable to Hostinger's production environment. The WordPress site must remain online, including its API and uploads. If it later moves to a CMS subdomain, update WORDPRESS_URL and preserve/redirect old media URLs.

```cmd
npx eslint src
npx tsc --noEmit
npm run build
npm start
```

Test `/`, `/articles/`, filters, search, next page, article details, YouTube/GIPHY embeds, dark mode, share button, `/sitemap.xml`, and contact/collaboration forms. WordPress GET requests use a 300-second revalidation interval and an 8-second timeout. New posts become visible after cache revalidation on traffic; no rebuild normally needed. Homepage omits the article section if the CMS is unavailable. Article list and details have an unavailable state. Existing global search links to article search; existing video and service search remain intact.

HTML is sanitized with sanitize-html and restricted iframe hosts (YouTube, YouTube NoCookie, Giphy). Other embeds/scripts and inline styles are intentionally stripped. Listing cards use WordPress medium-large images when present. Article URLs use `/articles/[slug]`. If both WordPress and Next publish identical full content publicly, choose a canonical/indexing strategy before switching the main domain. Currently article detail canonicals use the Next.js site's configured URL.

Validation: syntax and JSX text scan, ZIP integrity and mock WordPress normalization checks. Full dependency-aware lint/typecheck/build and live browser testing must be performed in the local project with its dependencies installed.

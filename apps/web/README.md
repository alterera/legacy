# alterera.net

Company website for Alterera Networks. Next.js 16 (App Router), React 19 and Tailwind CSS 4. Blog, portfolio, product and service content comes from Sanity. Images and videos are served from the Cloudflare R2 bucket `alterera`.

## Development

```bash
cp .env.example .env.local   # fill in the values
npm install
npm run dev                  # http://localhost:3000
```

## Design system

- Tokens are in `app/globals.css`: navy brand colors (`navy-800` = #192448), the `brand` accent (#2563EB), and the shared `container-page` and `bg-grid` utilities.
- Fonts: Space Grotesk for headings (`font-display`) and DM Sans for body text, loaded in `app/layout.tsx`.
- Shared pieces: `components/site/CtaLink.tsx` (buttons) and `components/site/SectionHeader.tsx` (section label and heading).
- Company facts, service lists and navigation are in `lib/site.ts`. Edit them there.

## Media on Cloudflare R2

Code refers to media by its `/public` path, for example `mediaUrl("/assets/about/we.webp")` (see `lib/media.ts`).

- If `NEXT_PUBLIC_MEDIA_BASE_URL` is set, the file is loaded from `<base>/assets/about/we.webp`.
- If it isn't set, the file is loaded from `/public`, which is convenient for local development.

**The key (path) inside the bucket is the same as the site path without the leading slash.**

```
alterera (bucket)
└── assets/
    ├── about/            we.webp, data-centre-girl.webp
    ├── backgrounds/      ship.jpg, bg-flower.jpg
    ├── icons/            web.jpg, app.jpg, saas.svg, devops.svg, ...
    │   └── 3d/           Fluent 3D icons (robot.png, globe.png, ...; MIT, Microsoft)
    ├── testimonials/     nipun.webp, chandan.png, karimul.png
    └── videos/
        ├── test.mp4      (About)
        ├── cubes.mp4     (Services)
        ├── industry.mp4  (Industries, service pages)
        └── (posters are the still images in about/ and backgrounds/, see lib/media.ts)
```

### One-time setup

1. **Make the bucket public.** In Cloudflare, go to R2, open the `alterera` bucket, then Settings, then Public access. Either:
   - connect a custom domain such as `media.alterera.net` (recommended: it's cached by Cloudflare's CDN and has no rate limits), or
   - enable the `r2.dev` subdomain (meant for testing only, because it's rate-limited).
2. **Add a CORS rule** under Settings, then CORS policy, so videos can stream to the site:
   ```json
   [{ "AllowedOrigins": ["https://alterera.net", "https://www.alterera.net", "http://localhost:3000"],
      "AllowedMethods": ["GET", "HEAD"], "AllowedHeaders": ["*"], "MaxAgeSeconds": 86400 }]
   ```
3. **Create an API token** under R2, then Manage API tokens, then Create API token. Choose **Object Read & Write** and limit it to the `alterera` bucket. Copy the Access Key ID, the Secret Access Key and your Account ID.
4. **Set the variables.**
   - In `.env.local` (on your machine only): `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET=alterera` and `NEXT_PUBLIC_MEDIA_BASE_URL`.
   - In Vercel, under Project, Settings, Environment Variables, add only `NEXT_PUBLIC_MEDIA_BASE_URL`. The R2 keys are needed only for uploading and must not be added to the deployment.
5. **Upload:**
   ```bash
   npm run media:upload -- --dry-run   # preview the keys
   npm run media:upload                # upload public/assets to assets/...
   ```
   Files that are already in the bucket with the same size are skipped. Use `--force` to upload them again. Files are cached for a year, so **give a changed file a new name** rather than overwriting the old one.
6. Redeploy. After you confirm the media loads from R2, you can delete the large files from `public/assets/videos` and `public/assets/backgrounds/dna.gif` so they aren't deployed.

### Before uploading videos, make them smaller

```bash
# Web-ready MP4, about 1–3 MB, no audio (write to a new folder, then replace the original)
mkdir -p optimized
ffmpeg -i cubes.mp4 -vf "scale=1280:-2" -c:v libx264 -crf 28 -preset slow -an -movflags +faststart optimized/cubes.mp4
# Then copy optimized/cubes.mp4 over public/assets/videos/cubes.mp4 and re-upload with --force
```

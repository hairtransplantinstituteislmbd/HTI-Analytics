# HTI Blog Publishing & SEO Checklist (`hti.com.pk/blog`)

## Where Blog Content Lives
- Blog data & articles: `src/blogData.js`
- Optimized blog cover images: `src/Images/opt/blog/`
- Automatic SEO tags, `BlogPosting` Schema.org JSON-LD, SSR static HTML (`dist/blog/<slug>/index.html`), and `dist/sitemap.xml`: handled automatically by `src/seo.js` and `scripts/prerender.mjs`.

---

## Step-by-Step Instructions to Publish a New Blog Post

1. **Choose a Clean, Concise URL Slug**
   - Lowercase words separated by hyphens (`-`), no dates or filler words.
   - Examples: `fue-vs-fut-comparison-pakistan`, `donor-area-healing-fue`.
   - Pick a category from: `methods` (FUE & FUT Methods), `facial-hair` (Facial Hair), `supportive-care` (Supportive Care), or `recovery-cost` (Recovery & Cost).

2. **Prepare a Compressed Cover Image**
   - Resize and export as `WebP` at `768x512` (under `80 KB`) inside `src/Images/opt/blog/`.
   - Import the image at the top of `src/blogData.js` and provide clear, descriptive contextual `coverAlt` text (no keyword stuffing).

3. **Draft On-Page SEO Metadata & Scannable Structure**
   - Add a new object to `blogPosts` in `src/blogData.js`:
     - `seoTitle` (50–62 characters): include primary keyword + Islamabad / HTI.
     - `metaDescription` (135–158 characters): summarize what the patient learns (techniques, recovery, cost factors).
     - `h1`: One clear main heading per post.
     - `sections`: Divide into logical `heading` (`H2`) and `subsections` (`H3`), short 2–3 line paragraphs, `bullets`, or `numbered` steps.
     - `internalLinks`: Add 2–4 links to relevant pages (`/service/...`, `/gallery`, `/hair-transplant-cost-pakistan`, `/doctor/...`, `/contact`).
     - `faq`: Add 2–3 concise real patient questions and answers.

4. **Build & Verify Before Uploading to cPanel**
   - Run `npm run build`.
   - Verify `dist/blog/<your-slug>/index.html` was created and `dist/sitemap.xml` includes `https://hti.com.pk/blog/<your-slug>`.

5. **Upload & Request Indexing in Google Search Console**
   - Upload the updated `dist/` contents to `public_html` on cPanel (overwrite files and keep `.htaccess` and `404.html`).
   - Open Google Search Console -> URL Inspection -> paste `https://hti.com.pk/blog/<your-slug>` -> click **Test Live URL** and **Request Indexing**.

# HTI website – SEO and image update

## How to publish
1. `npm install` then `npm run build` (this now also pre-builds every page as real HTML).
2. Upload the CONTENTS of the `dist` folder to your hosting (replace the old files), or push to Vercel.
3. In Google Search Console: Sitemaps -> submit `sitemap.xml`, then use URL Inspection -> Request Indexing on the homepage and the cost page.

## What changed
- Every page now has its own title, description, canonical link and structured data (src/seo.js).
- Each page is pre-built as static HTML, so Google reads the full content without running JavaScript.
- New page: /hair-transplant-cost-pakistan (questions and answers, no prices). Linked from the menu and footer.
- sitemap.xml is generated automatically at build time (32 pages). robots.txt added.
- Proper "Page not found" page with a real 404 status (public/.htaccess for Apache/cPanel, vercel.json for Vercel).
- Images: the two 9 MB doctor PNGs and other large PNG/JPG files were converted to WebP (real photos only,
  no AI editing). Below-the-fold images load lazily. Generic "Before"/"After" alt text made descriptive.
- No page text was changed.

## Things for you to check
- Meta Pixel in index.html still has YOUR_REAL_PIXEL_ID.
- Remove "hti 1.1.0.zip" from the live server if it is there (it is downloadable by anyone).
- Original large images are still in src/Images (unused now). You can delete them.
- The cost page text (graft ranges, FAQ answers) should be read by Dr. Humayun before publishing.

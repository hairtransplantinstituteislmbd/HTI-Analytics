# HTI Blog Publishing & SEO Checklist (`hti.com.pk/blog`)

## Option 1: No-Code Live Blog Admin Studio (Recommended)
Publish, edit, draft, or delete blog articles directly from your browser without touching any code:

1. **Open Admin Login**: Click the small **Login / Admin** icon right next to the **MENU** button in the top header (or open `/admin/blog`).
2. **Two-Step Private Authentication**:
   - **Step 1**: Enter your private Step-1 Access PIN / Password to unlock the sign-in screen.
   - **Step 2**: Sign in with your registered clinic email (or optional username alias configured inside Studio) and password. First-time setup requires verifying your email inbox once.
3. **Password Changes & Security Settings**:
   - Inside the logged-in Studio toolbar, click **Security & Password** to set a login username alias, rotate your Step-1 access passcode, or send a password verification link to your registered Gmail inbox.
4. **One-Time Firebase Console Setup**:
   - Open Firebase Console -> **Authentication -> Sign-in method** -> enable **Email/Password**.
   - Under **Authentication -> Settings -> Authorized domains**, add `hti.com.pk` and `www.hti.com.pk`.
5. **Use Built-In Sample Templates (Available After Login)**:
   - Inside the logged-in Studio toolbar, click **Load Sample Article** to fill a complete clinical template, or **Download Word Sample (.doc)** for a full Microsoft Word guide + sample article.

---

## Option 2: Static Prerendered Articles (`src/blogData.js`)
Built-in starter articles live in `src/blogData.js` and generate static HTML files (`dist/blog/<slug>/index.html`) + `dist/sitemap.xml` during `npm run build`.

# Hostinger Deployment: WordPress Backend (Headless)

Since you are now using **WordPress** as your backend, you **don't need to upload any backend files** or run a separate Node.js server! WordPress (on your Hostinger account) handles everything.

You only need to deploy your **React Frontend**.

---

## 1. Prepare Category Alignment
Ensure you have created the categories (India, World, Politics, etc.) in your WordPress dashboard with the correct slugs as discussed.

## 2. Prepare the Frontend (React)
1. In your local project root, ensure your `api.js` points to your live WordPress URL:
   `https://admin.thebharatmirror.com/wp-json/wp/v2`
2. Run the build command in your terminal:
   ```powershell
   npm run build
   ```
3. This generates a **`dist/`** folder in your project root. 
4. Zip the **contents** of this `dist/` folder.

---

## 3. Upload to Hostinger hPanel
1. Login to **Hostinger hPanel**.
2. Go to **File Manager** -> `public_html`.
3. **Delete** any existing files there (like default `index.php` if you don't want the WordPress site showing on the main domain).
4. Upload your `dist.zip` and **Extract** it directly into `public_html`.

## 4. Fix React Routing (IMPORTANT)
Create a file named `.htaccess` in `public_html` (if it doesn't exist) and paste this:
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteCond %{REQUEST_FILENAME} !-l
  RewriteRule . /index.html [L]
</IfModule>
```

---

## Your Setup Now:
- **Backend**: You manage news at `admin.thebharatmirror.com/wp-admin`.
- **Frontend**: Your visitors see the high-density news portal at `yourdomain.com`.
- **No extra files**: No Node.js server needed. No `backend/` folder needed.

> [!TIP]
> This is the most professional and easiest way to run "The Bharat Mirror" on a Basic Hostinger plan!

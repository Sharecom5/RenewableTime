# Deployment Guide for The Bharat Mirror

This guide outlines how to deploy your **Node.js Backend** and **React Frontend**.

## Prerequisites

-   **GitHub Repository**: Ensure your code is pushed to GitHub.
-   **Accounts**:
    -   [Render](https://render.com) (Recommended for Backend) or Railway/Heroku.
    -   [Vercel](https://vercel.com) (Recommended for Frontend) or Netlify.

---

## Part 1: Backend Deployment (Render.com)

We will deploy the `backend/` folder as a Node.js service.

1.  **Log in to Render** and click **New +** -> **Web Service**.
2.  **Connect GitHub**: Select your repository.
3.  **Configure Service**:
    -   **Name**: `bharat-mirror-backend` (or similar)
    -   **Root Directory**: `backend` (Important! This tells Render to look in the backend folder)
    -   **Environment**: `Node`
    -   **Build Command**: `npm install`
    -   **Start Command**: `node server.js`
4.  **Environment Variables**:
    -   Add `PORT` with value `5000` (or leave default if Render assigns one, but code uses PORT env).
    -   Add `NODE_ENV` with value `production`.
5.  **Click "Create Web Service"**.
6.  **Copy the URL**: Once deployed, Render will give you a URL (e.g., `https://bharat-mirror-backend.onrender.com`). **Save this URL.**

---

## Part 2: Frontend Deployment (Hostinger)

We will deploy the `dist/` folder (built React app) to Hostinger.

1.  **Build the Project**:
    -   Open your terminal in the project root.
    -   Run the build command:
        ```bash
        npm run build
        ```
    -   This will create a `dist` folder with your production website.

2.  **Prepare for Upload**:
    -   Locate the `dist` folder in your project.
    -   (Optional but recommended) Zip the contents of the `dist` folder (select all files inside `dist` -> Right click -> Send to -> Compressed (zipped) folder).

3.  **Upload to Hostinger**:
    -   Log in to your **Hostinger hPanel**.
    -   Go to **Websites** -> **Manage** (for `thebharatmirror.com`).
    -   Open **File Manager**.
    -   Navigate to `public_html`.
    -   **Delete** default files (like `default.php`) if any.
    -   **Upload** your files (or the zip file) from the `dist` folder here.
    -   If you uploaded a zip, **Extract** it directly into `public_html`.
    -   **Important**: Ensure `index.html` is directly inside `public_html`, not inside a subfolder like `dist`.

4.  **Configure React Routing (.htaccess)**:
    -   I have already created a `.htaccess` file in your `public` folder, which should be included in your build.
    -   Verify that a `.htaccess` file exists in `public_html` on Hostinger.
    -   If not, create a new file named `.htaccess` in `public_html` and paste this content:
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

## Part 3: Backend Deployment (Hostinger)

You can deploy the backend on Hostinger **IF** your plan supports **Node.js** (available on most Business/Cloud plans).

### Method 1: Using "Setup Node.js App" (Shared Hosting)

1.  **Prepare Backend**:
    -   Zip the contents of your `backend` folder (excluding `node_modules`).
2.  **Upload**:
    -   In Hostinger File Manager, create a folder (e.g., `api-backend`) outside of `public_html` (for security) or inside if you prefer.
    -   Upload and extract your backend zip there.
3.  **Setup Node.js**:
    -   Go to **hPanel** -> **Advanced** -> **Node.js**.
    -   **Application Root**: Enter the path to your backend folder (e.g., `api-backend`).
    -   **Application URL**: `api` (to make it accessible at `thebharatmirror.com/api`) or use a subdomain `admin`.
    -   **Application Startup File**: `server.js`.
    -   **Version**: Select Node 18 or 20.
    -   Click **Create**.
4.  **Install Dependencies**:
    -   Once created, click **NPM Install** button in the Node.js settings.
5.  **Environment Variables**:
    -   In the Node.js settings, add proper environment variables (PORT might be handled by Hostinger, but add `NODE_ENV=production`).
6.  **Access**:
    -   Your API should now be running.

### Method 2: VPS (Full Control)

If you have a VPS plan:
1.  SSH into your VPS.
2.  Install Node.js:
    ```bash
    curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
    sudo apt-get install -y nodejs
    ```
3.  Clone your repo or upload files.
4.  Install PM2 to keep server running:
    ```bash
    sudo npm install -g pm2
    cd backend
    npm install
    pm2 start server.js --name "bharat-backend"
    pm2 save
    pm2 startup
    ```
5.  Configure Nginx to reverse proxy (e.g., map `admin.thebharatmirror.com` to port 5000).

---

## Part 4: Connect Frontend to Backend

1.  **Determine Backend URL**:
    -   If Key used Method 1 (Shared Node.js): It might be `https://thebharatmirror.com/api` (if you set URL to `api`).
    -   If you used Method 2 (VPS) or Render: It is your `admin.thebharatmirror.com`.
2.  **Update Config**:
    -   In your local project, create/edit `.env`:
        ```
        VITE_API_BASE_URL=https://your-backend-url.com
        ```
3.  **Re-build & Upload**:
    -   `npm run build`
    -   Upload `dist` contents to `public_html`.

---

## Troubleshooting

-   **Backend 404/Connection Refused**: Check the `VITE_API_BASE_URL` in Vercel. It MUST NOT have a trailing slash if your code adds one, or ensure it matches `.../api`.
-   **CORS Errors**: Check `backend/server.js`. Ensure the Vercel frontend URL is in the `allowedOrigins` list.

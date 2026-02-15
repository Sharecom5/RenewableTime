---
description: How to deploy The Bharat Mirror (Fullstack)
---

# Deploying The Bharat Mirror

To take your news portal "Live", you need to host both the **Frontend** (React) and the **Backend** (Node.js).

## 1. Prepare for Deployment

### A. Environment Variables
Create a `.env` file in the root of your project if you don't have one:
```env
VITE_API_BASE_URL=https://your-backend-url.com/api
```

### B. Build the Frontend
Run this command in the project root to generate the production-ready files:
```powershell
npm run build
```
This will create a `dist/` folder. This folder contains all the frontend files you need to upload.

---

## 2. Deploy the Frontend (React)

You can use free services like **Vercel** or **Netlify**:

### Using Vercel (Recommended)
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the project root.
3. Select "Yes" to set up and deploy.
4. When asked for the "Output Directory", ensure it is `dist`.

---

## 3. Deploy the Backend (Node.js)

Since your backend uses `db.json`, you should use a service that supports persistent disks or simply host it on a VPS (like DigitalOcean or Hostinger VPS).

### Using Render/Railway (Free Tiers)
1. Push your code to a **GitHub Repository**.
2. Connect your repository to **Render** or **Railway**.
3. Set the **Build Command**: `cd backend && npm install`
4. Set the **Start Command**: `node backend/server.js`

> [!IMPORTANT]
> Since the backend uses `db.json`, any news you add while the server is running might be lost on some "Serverless" platforms when they restart. For a permanent "Live" site, it is recommended to move the data to a MongoDB database later.

---

## 4. Connection Checklist
1. Copy the **URL of your deployed backend** (e.g., `https://bharat-mirror-api.onrender.com`).
2. Go to your frontend hosting settings (Vercel/Netlify).
3. Add an Environment Variable: `VITE_API_BASE_URL` = `https://your-backend-url.com/api`.
4. Re-deploy the frontend.

Your site should now be Live and fully functional!

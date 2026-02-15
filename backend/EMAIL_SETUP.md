# Email Setup Guide for The Bharat Mirror

## Overview
The contact form now sends two emails when a user submits:
1. **Admin Notification** → `contact@thebharatmirror.com` (you receive the form details)
2. **User Confirmation** → User's email (auto-reply thanking them)

## Quick Setup (Hostinger Email)

### Step 1: Get Your Hostinger Email Password
1. Log in to your Hostinger account
2. Go to **Email → Accounts**
3. Find `contact@thebharatmirror.com`
4. If you don't remember the password, click **Change/Reset Password**
5. **Copy the password** (you'll need this in Step 2)

### Step 2: Create `.env` File
In the `backend` folder, create a file named `.env` with:

```env
EMAIL_SERVICE=hostinger
EMAIL_HOST=smtp.hostinger.com
EMAIL_PORT=465
EMAIL_SECURE=true
EMAIL_USER=contact@thebharatmirror.com
EMAIL_PASSWORD=your-hostinger-email-password
ADMIN_EMAIL=contact@thebharatmirror.com
```

**Replace** `your-hostinger-email-password` with your actual Hostinger email password from Step 1.

### Step 3: Update Email Service Code
The email service needs to support Hostinger's SMTP. I'll update that file now.

### Step 4: Restart Backend Server
```bash
# Stop the current server (Ctrl+C)
# Start it again
npm start
```

## Testing

1. Go to your website contact form: http://localhost:5173/contact
2. Fill out and submit the form
3. Check:
   - ✅ Admin email (`contact@thebharatmirror.com`) receives notification
   - ✅ User email receives auto-reply confirmation

## Troubleshooting

### "Email service not configured" in console
- Make sure `.env` file exists in the `backend` folder
- Check that all environment variables are set correctly
- Restart the backend server

### Emails not arriving
- Check spam folder in your Hostinger webmail
- Verify the email password is correct (no extra spaces)
- Check backend console for error messages
- Try logging into Hostinger webmail to confirm the account works

### Alternative SMTP Settings (if 465 doesn't work)
Try port 587 with TLS instead:
```env
EMAIL_PORT=587
EMAIL_SECURE=false
```

## Security Notes

- ⚠️ **NEVER commit `.env` file to GitHub** (it contains sensitive passwords)
- `.env` is already in `.gitignore`
- Use `.env.example` as a template for others

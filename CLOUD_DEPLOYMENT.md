# Cloud Deployment Guide - 24/7 WhatsApp Bot

## Step-by-Step Instructions to Deploy on Render.com (Free)

### Prerequisites
- GitHub account
- Render.com account (free)

### Step 1: Initialize Git Repository

Open your terminal in the project folder and run:

```bash
git init
git add .
git commit -m "Initial commit"
```

### Step 2: Create GitHub Repository

1. Go to https://github.com/new
2. Create a new repository (name it: whatsapp-bot)
3. Don't initialize with README (we already have files)
4. Click "Create repository"

### Step 3: Push to GitHub

```bash
git remote add origin https://github.com/YOUR_USERNAME/whatsapp-bot.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

### Step 4: Deploy on Render.com

1. Go to https://render.com
2. Sign up (free)
3. Click "New +"
4. Select "Web Service"
5. Click "Connect GitHub"
6. Authorize Render to access your GitHub
7. Select your `whatsapp-bot` repository
8. Configure:
   - **Name**: whatsapp-bot
   - **Branch**: main
   - **Runtime**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `node index.js`
   - **Instance Type**: Free
9. Click "Create Web Service"

### Step 5: Authenticate Your Bot

1. After deployment, Render will show logs
2. Wait for the QR code to appear in the logs
3. Open WhatsApp on your phone
4. Go to Settings → Linked Devices
5. Tap "Link a Device"
6. Scan the QR code from Render logs

### Step 6: Verify 24/7 Operation

- Your bot will now run 24/7 on Render
- It will stay active even when your computer is off
- Render's free tier keeps it running continuously

## Important Notes

### Free Tier Limitations
- Render free tier: 512MB RAM
- May have occasional restarts
- Sleep after 15 minutes of inactivity (but WhatsApp bot stays active due to connections)

### If Render Doesn't Work

Try **Fly.io** (requires credit card for verification):
1. Install Fly CLI: `curl -L https://fly.io/install.sh | sh`
2. Sign up: `fly auth signup`
3. Deploy: `fly launch`
4. Start: `fly deploy`

### Alternative: Paid VPS (Most Reliable)

If you need guaranteed 24/7 uptime:
- **DigitalOcean**: $5/month
- **Linode**: $5/month
- **AWS Lightsail**: $3.50/month

These provide full control and guaranteed uptime.

## Troubleshooting

### Bot stops responding
- Check Render logs
- Re-authenticate by scanning QR code again

### QR code not appearing
- Wait 2-3 minutes after deployment
- Check if build succeeded

### Memory issues
- Free tier has 512MB RAM limit
- Consider upgrading to paid tier if needed

## Summary

Your bot will now:
✅ Run 24/7 on cloud
✅ Work when your computer is off
✅ Auto-reply to messages automatically
✅ Stay authenticated (until you logout from WhatsApp Web)

The deployment is ready. Follow the steps above to deploy it!

# 🚀 OpClicks Sales Portal - Deployment Guide

## What This Is
Your OpClicks-branded sales commission tracking portal with GoHighLevel integration.

## Quick Setup (10 Minutes Total)

### Step 1: Local Setup (3 minutes)
1. Extract this folder to your Desktop
2. Open Terminal and run:
   ```bash
   cd ~/Desktop/sales-portal-final
   npm install
   npm run dev
   ```
3. Open http://localhost:3000
4. Test login with: `rep@demo.com` / `demo123`

### Step 2: Push to GitHub (2 minutes)
1. Open GitHub Desktop
2. File → Add Local Repository
3. Choose the `sales-portal-final` folder
4. Click "Create a repository"
5. Repository name: `opclicks-sales-portal`
6. Git Ignore: Select "None" (we already have a .gitignore file)
7. Click "Create Repository"
8. Click "Publish repository"
9. Uncheck "Keep this code private" (optional)
10. Click "Publish Repository"

### Step 3: Deploy to Vercel (5 minutes)
1. Go to https://vercel.com
2. Sign in with GitHub
3. Click "Add New..." → "Project"
4. Find "opclicks-sales-portal" → Click "Import"
5. **BEFORE DEPLOYING** - Add Environment Variables:
   
   Click "Environment Variables" and add these TWO:
   
   ```
   Name: NEXT_PUBLIC_GHL_API_KEY
   Value: pit-1fcf1947-3dd4-4763-b5f2-b53af9205a99
   Environments: Check all (Production, Preview, Development)
   ```
   
   ```
   Name: NEXT_PUBLIC_GHL_LOCATION_ID
   Value: 6Fs3iRIjTfGF1l9NYQUo
   Environments: Check all
   ```

6. Click "Deploy"
7. Wait 2-3 minutes
8. Your live URL: `opclicks-sales-portal.vercel.app`

## Demo Credentials
- Rep: `rep@demo.com` / `demo123`
- Admin: `admin@demo.com` / `admin123`

## Features
✅ OpClicks branding (logo, colors, Poppins font)
✅ Modern card-based UI
✅ Sales rep dashboard
✅ Admin approval workflow
✅ 20% commission calculation
✅ GoHighLevel API integration ready

## Troubleshooting

**If Vercel shows 404:**
1. Make sure you added BOTH environment variables
2. Go to Deployments → Click ... → Redeploy

**If GitHub shows "File size limit":**
- This shouldn't happen anymore - the .gitignore is properly configured

**If local site won't start:**
- Make sure Node.js is installed
- Try `rm -rf node_modules && npm install`

## Making Changes

To update the live site:
1. Make changes locally
2. Test with `npm run dev`
3. In GitHub Desktop: Commit → Push
4. Vercel auto-deploys in ~2 minutes

## Your GHL Integration
Your API credentials are already configured:
- Location ID: 6Fs3iRIjTfGF1l9NYQUo
- API Key: (configured in environment variables)

Ready to go! 🎉

# 🚀 Quick Start Guide

Get your Sales Commission Portal running in 5 minutes!

## Step 1: Install Node.js (if needed)
Download from: https://nodejs.org/ (get the LTS version)

## Step 2: Open Terminal/Command Prompt
- **Mac**: Open Terminal (search for it in Spotlight)
- **Windows**: Open Command Prompt or PowerShell

## Step 3: Navigate to the Project
```bash
cd path/to/sales-portal
```

## Step 4: Install & Run
```bash
npm install
npm run dev
```

## Step 5: Open in Browser
Go to: **http://localhost:3000**

## Test It Out!

### Login as Sales Rep:
- Email: `rep@demo.com`
- Password: `demo123`

Try:
- View your earnings dashboard
- Submit a new deal
- See it appear as "pending"

### Login as Admin:
- Email: `admin@demo.com`
- Password: `admin123`

Try:
- See the pending deal you just created
- Approve or reject it
- Watch it update in real-time

## What's Already Set Up ✅

- ✅ Your GoHighLevel API credentials (in `.env.local`)
- ✅ 20% commission calculation
- ✅ Demo accounts with sample data
- ✅ Approval workflow
- ✅ Modern, responsive UI

## Next Steps

1. Test the demo thoroughly
2. Add your actual sales reps (edit `app/api/auth/login/route.ts`)
3. Deploy to Vercel (it's free!): https://vercel.com
4. Optional: Connect Supabase for persistent storage

## Need Help?

Check the full README.md for:
- Detailed feature explanations
- GoHighLevel integration guide
- Deployment instructions
- Troubleshooting tips

---

**That's it!** Your portal is ready to use. 🎉

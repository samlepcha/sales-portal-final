# How to Push Updates to Vercel

## Step 1: Add Environment Variables in Vercel (ONE TIME SETUP)

1. Go to https://vercel.com/dashboard
2. Click on your "opclicks-sales-portal" project
3. Click "Settings" tab
4. Click "Environment Variables" in the left sidebar
5. Add these variables:

```
Name: NEXT_PUBLIC_GHL_API_KEY
Value: pit-1fcf1947-3dd4-4763-b5f2-b53af9205a99
Environments: Production, Preview, Development (check all)
```

```
Name: NEXT_PUBLIC_GHL_LOCATION_ID  
Value: 6Fs3iRIjTfGF1l9NYQUo
Environments: Production, Preview, Development (check all)
```

6. Click "Save" for each

## Step 2: Push Updates Using GitHub Desktop

1. Open GitHub Desktop
2. Select your "opclicks-sales-portal" repository
3. You'll see any changed files in the left panel
4. Write a commit message (e.g., "Fix deployment issues")
5. Click "Commit to main"
6. Click "Push origin" button (top right)
7. Vercel will automatically detect the push and redeploy
8. Wait 1-2 minutes, then check your live URL

## Your Live URL
https://opclicks-sales-portal.vercel.app

## Troubleshooting

If you still see 404:
1. Check Build Logs in Vercel (Deployments tab > click latest > Build Logs)
2. Make sure environment variables are added
3. Try clicking "Redeploy" in Vercel

If site works locally but not on Vercel:
- Double check environment variables are set in Vercel
- Make sure all files were pushed to GitHub

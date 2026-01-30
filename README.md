# Sales Commission Portal

A complete sales commission tracking portal with GoHighLevel integration. This portal allows sales reps to submit deals and track their earnings, while admins can approve/reject deals and manage payouts.

## 🚀 Features

### For Sales Reps:
- ✅ View total earnings and commission breakdown
- ✅ Submit new deals with automatic commission calculation (20% of cash collected)
- ✅ Track deal status (pending, approved, rejected, paid)
- ✅ View deal history with detailed information

### For Admins:
- ✅ Review and approve/reject pending deals
- ✅ Mark deals as paid once commission is sent
- ✅ View all deals across all reps
- ✅ See total pending commissions and approved amounts

### Technical Features:
- ✅ GoHighLevel API integration ready
- ✅ Clean, professional UI with Tailwind CSS
- ✅ Responsive design (works on mobile, tablet, desktop)
- ✅ Simple authentication system
- ✅ Real-time updates

## 📋 Prerequisites

- Node.js 18+ installed on your computer
- A text editor (VS Code recommended)
- GoHighLevel account with API access

## 🛠️ Installation & Setup

### Step 1: Install Node.js

If you don't have Node.js installed:
1. Go to https://nodejs.org/
2. Download the LTS version (recommended)
3. Run the installer and follow instructions

### Step 2: Extract and Setup Project

1. Extract the `sales-portal` folder to your desired location
2. Open Terminal (Mac) or Command Prompt (Windows)
3. Navigate to the project folder:
   ```bash
   cd path/to/sales-portal
   ```

### Step 3: Install Dependencies

Run this command in the terminal:
```bash
npm install
```

This will install all required packages (Next.js, React, Tailwind CSS, etc.)

### Step 4: Configure Environment Variables

The `.env.local` file already has your GHL credentials set up:
- GHL API Key: `pit-1fcf1947-3dd4-4763-b5f2-b53af9205a99`
- GHL Location ID: `6Fs3iRIjTfGF1l9NYQUo`

**Optional:** If you want to use Supabase for persistent database storage (instead of in-memory storage):
1. Go to https://supabase.com and create a free account
2. Create a new project
3. Go to Project Settings > API
4. Copy your Project URL and anon key
5. Update `.env.local` with these values

### Step 5: Run the Development Server

Start the app with:
```bash
npm run dev
```

The portal will open at: **http://localhost:3000**

## 🔐 Demo Login Credentials

### Sales Rep Accounts:
- Email: `rep@demo.com` | Password: `demo123`
- Email: `jane@demo.com` | Password: `demo123`
- Email: `mike@demo.com` | Password: `demo123`

### Admin Account:
- Email: `admin@demo.com` | Password: `admin123`

## 🎯 How to Use

### As a Sales Rep:

1. **Log in** with rep credentials
2. **View your dashboard** - see total earnings, pending commissions, and deal count
3. **Submit a new deal**:
   - Click "+ Submit New Deal"
   - Enter client name
   - Enter deal amount
   - Enter cash collected (commission auto-calculates at 20%)
   - Add optional notes
   - Submit for approval
4. **Track your deals** - view status of all submitted deals

### As an Admin:

1. **Log in** with admin credentials
2. **Review pending deals** - see all deals awaiting approval
3. **Approve or reject**:
   - Click "Approve" to accept a deal
   - Click "Reject" and provide a reason
4. **Mark as paid** - once commission is sent, mark deal as "Paid"
5. **View all deals** - switch to "All Deals" tab to see complete history

## 🔗 GoHighLevel Integration

The portal is configured to work with your GHL account. The integration includes:

### Current Setup:
- API credentials already configured in `.env.local`
- Functions ready to:
  - Fetch opportunities from GHL
  - Create new opportunities in GHL
  - Update opportunity status
  - Sync deal data

### To Enable Full GHL Sync:

The basic structure is in place. To activate full integration:

1. Open `lib/ghl.ts` - this contains all GHL API functions
2. The portal can sync deals to GHL opportunities automatically
3. To enable, update the deal submission to also create GHL opportunities

Example workflow:
- Rep submits deal → Creates in portal → Syncs to GHL as opportunity
- Admin approves → Updates GHL opportunity status
- Deal marked paid → Updates GHL with payment info

## 📁 Project Structure

```
sales-portal/
├── app/
│   ├── page.tsx                 # Login page
│   ├── dashboard/
│   │   └── page.tsx            # Sales rep dashboard
│   ├── admin/
│   │   └── page.tsx            # Admin dashboard
│   └── api/
│       ├── auth/login/         # Authentication endpoint
│       ├── deals/              # Deal management for reps
│       └── admin/deals/        # Admin deal management
├── lib/
│   ├── ghl.ts                  # GoHighLevel API integration
│   ├── dataStore.ts            # In-memory data storage
│   └── supabase.ts             # Supabase database setup (optional)
├── .env.local                   # Configuration (GHL credentials)
└── package.json                # Project dependencies
```

## 🚀 Deployment Options

### Option 1: Vercel (Recommended - FREE)

1. Push your code to GitHub
2. Go to https://vercel.com
3. Click "Import Project"
4. Connect your GitHub repo
5. Add environment variables from `.env.local`
6. Click "Deploy"

Your portal will be live at a free Vercel URL!

### Option 2: Netlify (FREE)

1. Push code to GitHub
2. Go to https://netlify.com
3. Click "Add new site" → "Import an existing project"
4. Connect repo and deploy

### Option 3: Your Own Server

If you have a server with Node.js:
```bash
npm run build
npm start
```

## 🔄 Switching to Persistent Database

Currently uses in-memory storage (data resets on server restart). To use Supabase:

1. Create a Supabase project (free at https://supabase.com)
2. In Supabase SQL Editor, run the schema from `lib/supabase.ts`
3. Update `.env.local` with your Supabase credentials
4. Uncomment database calls in API routes
5. Restart the server

## 🎨 Customization

### Change Commission Rate:
Edit `lib/ghl.ts` - find `calculateCommission` function and change `0.20` (20%) to your desired rate.

### Add More Sales Reps:
Edit `app/api/auth/login/route.ts` - add new users to the `DEMO_USERS` array.

### Styling:
All styles use Tailwind CSS. Colors and layouts are in the page files (`app/dashboard/page.tsx`, `app/admin/page.tsx`).

## ⚠️ Important Notes

- **Demo Mode**: Currently runs in demo mode with in-memory storage
- **Security**: For production, implement proper authentication (JWT tokens, password hashing)
- **GHL API**: API calls are set up but test them with your specific GHL setup
- **Data Persistence**: Use Supabase (or another database) for production

## 🐛 Troubleshooting

**Port already in use?**
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
# Or use a different port
npm run dev -- -p 3001
```

**GHL API not working?**
- Verify API key is correct in `.env.local`
- Check Location ID is correct
- Ensure API key has proper permissions in GHL

**Dependencies not installing?**
```bash
# Clear npm cache
npm cache clean --force
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📞 Support

For questions about:
- **The portal**: Check code comments in files
- **GoHighLevel API**: Visit GHL documentation
- **Deployment**: Check Vercel/Netlify docs

## 📝 Next Steps

1. Test the portal with demo credentials
2. Test GHL API integration
3. Add your real sales rep accounts
4. Customize branding and colors
5. Deploy to Vercel
6. Switch to Supabase for persistence
7. Add additional features as needed

Enjoy your new sales commission portal! 🎉

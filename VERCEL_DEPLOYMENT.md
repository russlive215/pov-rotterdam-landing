# 🚀 Deploy Your PoV Rotterdam Site to Vercel

Your site is now ready for deployment with full Stripe payment processing! Here's your step-by-step guide.

## 📋 Prerequisites

- [Vercel account](https://vercel.com) (free)
- [GitHub account](https://github.com) (free) 
- Your Stripe secret key (from [Stripe Dashboard](https://dashboard.stripe.com/apikeys))

## 🔑 Get Your Stripe Secret Key

1. Go to [Stripe Dashboard > API Keys](https://dashboard.stripe.com/apikeys)
2. Copy your **Secret key** (starts with `sk_live_...`)
3. **NEVER share this key publicly!**

## 📁 Step 1: Upload to GitHub

1. **Create a new repository** on GitHub
2. **Upload your files** to the repository:
   ```
   PoV Rotterdam Landing Page/
   ├── index.html
   ├── styles.css  
   ├── payment.js
   ├── package.json
   ├── vercel.json
   ├── .gitignore
   ├── api/
   │   └── process-payment.js
   └── README files...
   ```

## 🌐 Step 2: Deploy to Vercel

### Option A: Through Vercel Dashboard (Easier)
1. Go to [vercel.com](https://vercel.com)
2. Sign up/Login with GitHub
3. Click **"New Project"**
4. **Import your GitHub repository**
5. Click **Deploy** (Vercel will auto-detect settings)

### Option B: Using Vercel CLI
```bash
npm install -g vercel
cd "PoV Rotterdam Landing Page"
vercel
```

## 🔐 Step 3: Add Environment Variables

**Critical**: Add your Stripe secret key to Vercel:

1. In Vercel Dashboard, go to your project
2. Click **Settings** → **Environment Variables**  
3. Add new variable:
   - **Name**: `STRIPE_SECRET_KEY`
   - **Value**: `sk_live_your_actual_secret_key_here`
   - **Environments**: Production, Preview, Development
4. Click **Save**

## ✅ Step 4: Redeploy

After adding environment variables:
1. Go to **Deployments** tab
2. Click **"Redeploy"** on the latest deployment
3. ✅ Your site is now live with working payments!

## 🧪 Step 5: Test Your Payment

1. Visit your deployed site
2. Scroll to "Get Your Copy" section
3. **Test with real cards** (you're using live keys!)
4. Check your [Stripe Dashboard](https://dashboard.stripe.com) for payments

### Test Cards (if you want to use test mode)
- **Test Card**: 4242 4242 4242 4242
- **Any future expiry** and **any CVC**

## 📊 Monitor Payments

- **Stripe Dashboard**: View all payments, refunds, customers
- **Vercel Functions**: Monitor function logs and errors
- **Email Receipts**: Customers automatically get email receipts

## 🔧 Customization

### Change Price
Update in 3 places:
1. `index.html` (lines 108, 130) 
2. `api/process-payment.js` (line 26)
3. `payment.js` (no changes needed)

### Update Product Details
Edit `api/process-payment.js`:
```javascript
description: 'Your new product description',
metadata: {
  product: 'Your Product Name'
}
```

## 🚨 Security Checklist

- ✅ Secret key is in environment variables (not in code)
- ✅ `.gitignore` prevents committing secrets
- ✅ Using HTTPS (Vercel provides this automatically)
- ✅ CORS headers configured for security

## 🆘 Troubleshooting

### Payment Not Working?
1. Check Vercel function logs in dashboard
2. Verify `STRIPE_SECRET_KEY` is set correctly
3. Ensure secret key starts with `sk_live_`

### "Function Not Found" Error?
1. Make sure `api/process-payment.js` exists
2. Redeploy after adding the file

### Need Help?
- [Vercel Documentation](https://vercel.com/docs)
- [Stripe Documentation](https://stripe.com/docs)

---

## 🎉 You're Done!

Your PoV Rotterdam landing page is now live with:
- ✅ Professional payment processing
- ✅ Automatic email receipts  
- ✅ Secure server-side handling
- ✅ Mobile-responsive design
- ✅ Real-time error handling

**Your site will be available at**: `https://your-project-name.vercel.app`
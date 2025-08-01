# Stripe Integration Setup

## Overview
Your PoV Rotterdam landing page now includes Stripe payment integration for magazine purchases. Here's how to complete the setup:

## 1. Get Your Stripe Keys

1. Create a Stripe account at [stripe.com](https://stripe.com)
2. Go to your Stripe Dashboard
3. Navigate to **Developers > API keys**
4. Copy your **Publishable key** (starts with `pk_test_` for test mode)

## 2. Configure the Payment System

### Update JavaScript Configuration
Open `payment.js` and replace the placeholder:

```javascript
// Replace this line:
const STRIPE_PUBLISHABLE_KEY = 'pk_test_YOUR_PUBLISHABLE_KEY_HERE';

// With your actual publishable key:
const STRIPE_PUBLISHABLE_KEY = 'pk_test_your_actual_key_here';
```

## 3. Server-Side Implementation Required

**Important**: The current implementation is client-side only for demonstration. For production, you need:

### Backend Payment Processing
- Create a server endpoint to handle payment completion
- Use your Stripe **Secret key** (never expose this in frontend code)
- Implement proper payment confirmation and order processing

### Example Server Endpoint (Node.js/Express)
```javascript
app.post('/process-payment', async (req, res) => {
  const { token, email } = req.body;
  
  try {
    const charge = await stripe.charges.create({
      amount: 2500, // €25.00 in cents
      currency: 'eur',
      source: token.id,
      description: 'PoV Rotterdam Magazine',
      receipt_email: email,
    });
    
    res.json({ success: true, charge });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});
```

## 4. Testing

### Test Mode
- Use test card numbers from [Stripe's documentation](https://stripe.com/docs/testing)
- Test card: `4242 4242 4242 4242`
- Any future expiry date and CVC

### Going Live
1. Activate your Stripe account
2. Replace test keys with live keys
3. Update the `STRIPE_PUBLISHABLE_KEY` in `payment.js`
4. Deploy your server-side payment processing

## 5. Features Included

- ✅ Responsive payment form
- ✅ Real-time card validation
- ✅ Error handling
- ✅ Loading states
- ✅ Success confirmation
- ✅ Email validation
- ✅ Design matches website theme

## 6. Security Notes

- Never commit secret keys to version control
- Use environment variables for sensitive data
- Implement proper server-side validation
- Consider implementing webhook handlers for payment confirmations

## 7. Customization

### Pricing
Update the price in:
- `index.html` (line 108 and 130)
- `payment.js` server call
- Backend payment processing

### Styling
Payment form styles are in `styles.css` starting from line 301.

---

**Need help?** Check [Stripe's documentation](https://stripe.com/docs) or their integration guides.
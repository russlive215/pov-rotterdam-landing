const Stripe = require('stripe');

export default async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');
  
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // Initialize Stripe with your secret key
    const stripe = Stripe(process.env.STRIPE_SECRET_KEY);
    
    const { token, email } = req.body;

    if (!token || !email) {
      return res.status(400).json({ 
        success: false, 
        error: 'Missing required fields: token and email' 
      });
    }

    // Create the charge
    const charge = await stripe.charges.create({
      amount: 2500, // €25.00 in cents
      currency: 'eur',
      source: token.id,
      description: 'PoV Rotterdam Magazine - Inaugural Issue',
      receipt_email: email,
      metadata: {
        product: 'PoV Rotterdam Magazine',
        issue: 'Inaugural Issue',
        guest_editor: 'Charlie Koolhaas'
      }
    });

    // Log successful payment (you can add more logging/database storage here)
    console.log('Payment successful:', {
      charge_id: charge.id,
      amount: charge.amount,
      email: email,
      timestamp: new Date().toISOString()
    });

    return res.status(200).json({
      success: true,
      charge_id: charge.id,
      message: 'Payment processed successfully!'
    });

  } catch (error) {
    console.error('Payment error:', error);
    
    // Handle different types of errors
    if (error.type === 'StripeCardError') {
      return res.status(400).json({
        success: false,
        error: error.message
      });
    }
    
    return res.status(500).json({
      success: false,
      error: 'An error occurred processing your payment. Please try again.'
    });
  }
}
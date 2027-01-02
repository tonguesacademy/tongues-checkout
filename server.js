const express = require('express');
const Stripe = require('stripe');

const app = express();
app.use(express.json());
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', 'https://tonguesacademy.com');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});
app.get('/health', (req, res) => {
  res.send('OK');
});
app.post('/create-checkout-session', async (req, res) => {
  try {
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      ui_mode: 'embedded',
      line_items: [{ price: 'price_1UqAWpJDPZdDuwnCnUUnzEtt', quantity: 1 }],
      return_url: 'https://tonguesacademy.com/register/?checkout=success',
      allow_promotion_codes: true,
    });
    res.json({ clientSecret: session.client_secret });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create checkout session' });
  }
});
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log('Listening on port ' + port);
});

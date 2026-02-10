# Payment Gateway Implementation Guide (JS/React/Node.js)

Implementing a secure payment gateway ensures that donations are handled safely and efficiently. We use **Stripe** as the standard, but the logic applies to Razorpay, PayPal, etc.

## 🛠️ Step 1: Backend Setup (Node.js/Express)

1. **Install Dependencies**:
   ```bash
   npm install stripe dotenv
   ```

2. **Server Configuration (`server/index.js`)**:
   ```javascript
   const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

   app.post('/create-payment-intent', async (req, res) => {
     const { amount } = req.body;
     try {
       const paymentIntent = await stripe.paymentIntents.create({
         amount: amount * 100, // Stripe expects cents
         currency: 'usd',
         automatic_payment_methods: { enabled: true },
       });
       res.send({ clientSecret: paymentIntent.client_secret });
     } catch (e) {
       res.status(400).send({ error: e.message });
     }
   });
   ```

## 🎨 Step 2: Frontend Setup (React)

1. **Install Dependencies**:
   ```bash
   npm install @stripe/react-stripe-js @stripe/stripe-js
   ```

2. **Load Stripe**:
   ```javascript
   import { loadStripe } from '@stripe/stripe-js';
   import { Elements } from '@stripe/react-stripe-js';

   const stripePromise = loadStripe('your_publishable_key_here');

   function App() {
     return (
       <Elements stripe={stripePromise}>
         <CheckoutForm />
       </Elements>
     );
   }
   ```

3. **Checkout Component**:
   ```javascript
   import { useStripe, useElements, PaymentElement } from '@stripe/react-stripe-js';

   const CheckoutForm = () => {
     const stripe = useStripe();
     const elements = useElements();

     const handleSubmit = async (event) => {
       event.preventDefault();
       if (!stripe || !elements) return;

       const result = await stripe.confirmPayment({
         elements,
         confirmParams: { return_url: "https://your-site.com/success" },
       });
       if (result.error) console.log(result.error.message);
     };

     return (
       <form onSubmit={handleSubmit}>
         <PaymentElement />
         <button disabled={!stripe}>Donate Now</button>
       </form>
     );
   };
   ```

## 🛡️ Step 3: Webhooks (Production Reliability)
Don't rely solely on the frontend "success" callback. Set up a webhook to listen for `payment_intent.succeeded` events to update your database and send tax receipts.

```javascript
app.post('/webhook', express.raw({type: 'application/json'}), (request, response) => {
  const sig = request.headers['stripe-signature'];
  let event;
  try {
    event = stripe.webhooks.constructEvent(request.body, sig, endpointSecret);
  } catch (err) {
    return response.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === 'payment_intent.succeeded') {
    const paymentIntent = event.data.object;
    // Fulfill the donation (update DB, send email)
  }
  response.json({received: true});
});
```

const express = require('express');
const router = express.Router();
const { protect } = require('./middleware/authMiddleware');
const axios = require('axios');

router.post('/stk-push', protect, async (req, res) => {
  const { amount, phoneNumber, orderId } = req.body;
  try {
    // Placeholder for M-Pesa Daraja API STK Push
    // You need to register with Safaricom Daraja API and obtain credentials
    // Replace with actual implementation using your Consumer Key, Consumer Secret, and Passkey
    const accessToken = ''; // Obtain via OAuth: https://developer.safaricom.co.ke/APIs/Authentication
    const url = 'https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest';
    const payload = {
      BusinessShortCode: 'YOUR_SHORTCODE',
      Password: 'YOUR_PASSWORD', // Generate using Daraja API guidelines
      Timestamp: new Date().toISOString().replace(/[^0-9]/g, '').slice(0, -3),
      TransactionType: 'CustomerPayBillOnline',
      Amount: amount,
      PartyA: phoneNumber,
      PartyB: 'YOUR_SHORTCODE',
      PhoneNumber: phoneNumber,
      CallBackURL: 'https://your-backend.com/mpesa/callback',
      AccountReference: orderId,
      TransactionDesc: 'Milk Delivery Payment',
    };

    // Uncomment and configure with actual credentials
    /*
    const response = await axios.post(url, payload, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    res.json(response.data);
    */
    res.json({ message: 'M-Pesa STK Push initiated (Placeholder)' });
  } catch (error) {
    res.status(500).json({ message: 'Payment error' });
  }
});

router.post('/callback', (req, res) => {
  // Handle M-Pesa callback to update order payment status
  console.log('M-Pesa Callback:', req.body);
  res.status(200).send('Callback received');
});

module.exports = router;
const express = require('express');
const router = express.Router();
const Payment = require('../models/Payment');
const { authMiddleware } = require('../middleware/auth');

router.post('/create', authMiddleware, async (req, res) => {
  try {
    const { auctionId, amount } = req.body;

    const payment = new Payment({
      auction: auctionId,
      buyer: req.userId,
      amount,
      status: 'pending'
    });

    await payment.save();
    res.status(201).json({ message: 'Pago iniciado', payment });
  } catch (error) {
    res.status(400).json({ error: 'Error' });
  }
});

router.get('/history', authMiddleware, async (req, res) => {
  try {
    const payments = await Payment.find({ buyer: req.userId }).sort('-createdAt').limit(50);
    res.json(payments);
  } catch (error) {
    res.status(500).json({ error: 'Error' });
  }
});

module.exports = router;

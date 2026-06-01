const express = require('express');
const router = express.Router();
const Bid = require('../models/Bid');
const Auction = require('../models/Auction');
const { authMiddleware } = require('../middleware/auth');

router.post('/', authMiddleware, async (req, res) => {
  try {
    const { auctionId, amount } = req.body;

    const auction = await Auction.findById(auctionId);
    if (!auction) return res.status(404).json({ error: 'Subasta no encontrada' });
    if (auction.status !== 'active') return res.status(400).json({ error: 'Subasta no activa' });
    if (amount < auction.currentPrice + auction.minIncrement) {
      return res.status(400).json({ error: 'Puja muy baja' });
    }

    const bid = new Bid({
      auction: auctionId,
      bidder: req.userId,
      amount
    });

    await bid.save();

    auction.currentPrice = amount;
    auction.currentWinner = req.userId;
    auction.bidsCount += 1;
    await auction.save();

    res.status(201).json({ message: 'Puja realizada', bid });
  } catch (error) {
    res.status(400).json({ error: 'Error' });
  }
});

router.get('/auction/:auctionId', async (req, res) => {
  try {
    const bids = await Bid.find({ auction: req.params.auctionId })
      .populate('bidder', 'username')
      .sort('-bidTime')
      .limit(50);

    res.json(bids);
  } catch (error) {
    res.status(500).json({ error: 'Error' });
  }
});

module.exports = router;

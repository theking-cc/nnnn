const express = require('express');
const router = express.Router();
const Auction = require('../models/Auction');
const { authMiddleware } = require('../middleware/auth');

router.get('/', async (req, res) => {
  try {
    const { category, search, page = 1 } = req.query;
    const limit = 20;
    const skip = (page - 1) * limit;

    let query = { status: 'active', endDate: { $gt: new Date() } };

    if (category) query.category = category;
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const auctions = await Auction.find(query)
      .populate('seller', 'username')
      .sort('-createdAt')
      .skip(skip)
      .limit(limit);

    const total = await Auction.countDocuments(query);

    res.json({
      auctions,
      pagination: { total, page: parseInt(page), pages: Math.ceil(total / limit) }
    });
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener subastas' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const auction = await Auction.findByIdAndUpdate(
      req.params.id,
      { $inc: { views: 1 } },
      { new: true }
    ).populate('seller', 'username').populate('currentWinner', 'username');

    if (!auction) return res.status(404).json({ error: 'Subasta no encontrada' });
    res.json({ auction });
  } catch (error) {
    res.status(500).json({ error: 'Error' });
  }
});

router.post('/', authMiddleware, async (req, res) => {
  try {
    const { title, description, category, startingPrice, endDate, images } = req.body;

    const auction = new Auction({
      title,
      description,
      category,
      startingPrice,
      endDate: new Date(endDate),
      images,
      seller: req.userId,
      status: 'active',
      startDate: new Date()
    });

    await auction.save();
    res.status(201).json({ message: 'Subasta creada', auction });
  } catch (error) {
    res.status(400).json({ error: 'Error al crear la subasta' });
  }
});

module.exports = router;

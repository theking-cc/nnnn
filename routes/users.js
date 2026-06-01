const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { authMiddleware } = require('../middleware/auth');

router.get('/:userId', async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });
    
    res.json({
      id: user._id,
      username: user.username,
      email: user.email,
      avatar: user.avatar,
      soldItems: user.soldItems,
      wonAuctions: user.wonAuctions,
      feedback: user.feedback,
      createdAt: user.createdAt
    });
  } catch (error) {
    res.status(500).json({ error: 'Error' });
  }
});

router.get('/:userId/profile', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Error' });
  }
});

module.exports = router;

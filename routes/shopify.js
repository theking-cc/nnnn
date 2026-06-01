const express = require('express');
const router = express.Router();

// Shopify webhook handler
router.post('/webhook', (req, res) => {
  const { topic } = req.headers;
  
  if (topic === 'orders/create') {
    console.log('Nueva orden de Shopify:', req.body);
  }
  
  res.status(200).json({ success: true });
});

// Get Shopify products
router.get('/products', async (req, res) => {
  try {
    // Implementar integración con Shopify API
    res.json({ products: [] });
  } catch (error) {
    res.status(500).json({ error: 'Error' });
  }
});

module.exports = router;

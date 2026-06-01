const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  auction: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Auction',
    required: true
  },
  buyer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  seller: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  paymentMethod: {
    type: String,
    enum: ['stripe', 'shopify', 'wallet'],
    default: 'stripe'
  },
  transactionId: String,
  status: {
    type: String,
    enum: ['pending', 'completed', 'failed', 'refunded'],
    default: 'pending'
  },
  platformFee: {
    type: Number,
    default: function() {
      return this.amount * 0.08;
    }
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

paymentSchema.index({ buyer: 1, status: 1 });
paymentSchema.index({ seller: 1, status: 1 });

module.exports = mongoose.model('Payment', paymentSchema);

const mongoose = require('mongoose');

const auctionSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: String,
  category: {
    type: String,
    required: true
  },
  images: [String],
  startingPrice: {
    type: Number,
    required: true,
    min: 0
  },
  currentPrice: {
    type: Number,
    default: function() { return this.startingPrice; }
  },
  minIncrement: {
    type: Number,
    default: function() { return this.startingPrice * 0.05; }
  },
  seller: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  currentWinner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  status: {
    type: String,
    enum: ['draft', 'active', 'closed', 'sold', 'cancelled'],
    default: 'draft'
  },
  startDate: {
    type: Date,
    required: true
  },
  endDate: {
    type: Date,
    required: true
  },
  bidsCount: {
    type: Number,
    default: 0
  },
  views: {
    type: Number,
    default: 0
  },
  condition: {
    type: String,
    enum: ['new', 'like-new', 'used', 'fair'],
    default: 'used'
  },
  location: {
    city: String,
    state: String,
    country: String
  },
  shipping: {
    available: Boolean,
    cost: Number,
    estimatedDays: Number
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'failed'],
    default: 'pending'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

auctionSchema.index({ status: 1, endDate: 1 });
auctionSchema.index({ seller: 1 });
auctionSchema.index({ category: 1 });

module.exports = mongoose.model('Auction', auctionSchema);

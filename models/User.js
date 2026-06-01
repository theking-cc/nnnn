const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    minlength: 3
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    match: [/.+@.+\..+/, 'Por favor ingresa un email válido']
  },
  password: {
    type: String,
    required: true,
    minlength: 6,
    select: false
  },
  phone: String,
  avatar: {
    type: String,
    default: 'https://ui-avatars.com/api/?name=User'
  },
  verificationStatus: {
    type: String,
    enum: ['unverified', 'verified', 'premium'],
    default: 'unverified'
  },
  balance: {
    type: Number,
    default: 0
  },
  soldItems: {
    type: Number,
    default: 0
  },
  wonAuctions: {
    type: Number,
    default: 0
  },
  feedback: {
    average: {
      type: Number,
      default: 5
    },
    count: {
      type: Number,
      default: 0
    }
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

userSchema.methods.comparePassword = async function(password) {
  return await bcrypt.compare(password, this.password);
};

module.exports = mongoose.model('User', userSchema);

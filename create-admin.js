// Script para crear un usuario admin
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('./models/User');

async function createAdmin() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('📍 Conectado a MongoDB');

    const adminExists = await User.findOne({ email: 'admin@pujazo.com' });
    if (adminExists) {
      console.log('✓ Admin ya existe');
      process.exit(0);
    }

    const admin = new User({
      username: 'admin',
      email: 'admin@pujazo.com',
      password: 'admin123',
      role: 'admin',
      verificationStatus: 'verified'
    });

    await admin.save();
    console.log('✓ Admin creado exitosamente');
    console.log('📧 Email: admin@pujazo.com');
    console.log('🔑 Password: admin123');
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

createAdmin();

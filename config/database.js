/**
 * PUJAZO - Configuración de MongoDB
 */

module.exports = {
  development: {
    url: process.env.MONGODB_URI || 'mongodb://localhost:27017/pujazo',
    options: {
      useNewUrlParser: true,
      useUnifiedTopology: true
    }
  }
};

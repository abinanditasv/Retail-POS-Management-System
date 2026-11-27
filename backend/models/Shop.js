const mongoose = require('mongoose');

const shopSchema = new mongoose.Schema({
  shopName: String,
  ownerName: String,
  phone: String,
  email: String,
  password: String,
  address: String
});

module.exports = mongoose.model('Shop', shopSchema);

const mongoose = require('mongoose');

const billSchema = new mongoose.Schema({
    customerName: String,
    customerPhone: String,
    products: [{ name: String, quantity: Number, price: Number }],
    totalAmount: Number,
    paymentMethod: String,
    shopId: { type: mongoose.Schema.Types.ObjectId, ref: 'Shop', required: true },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Bill', billSchema);

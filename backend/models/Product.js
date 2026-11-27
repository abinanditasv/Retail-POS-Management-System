const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: String,
    barcode: String,
    quantity: Number,
    price: Number,
    shopId: mongoose.Schema.Types.ObjectId
});

module.exports = mongoose.model('Product', productSchema);

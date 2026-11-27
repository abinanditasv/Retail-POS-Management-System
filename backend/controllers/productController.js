const Product = require('../models/Product');
const mongoose = require('mongoose');

// Add Product
exports.addProduct = async (req, res) => {
  try {
    const { name, barcode, quantity, price, shopId } = req.body;
    if (!mongoose.Types.ObjectId.isValid(shopId)) {
      return res.status(400).json({ message: 'Invalid shopId format' });
    }

    const newProduct = new Product({ name, barcode, quantity, price, shopId });
    await newProduct.save();
    res.status(201).json({ message: 'Product added successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update Product
exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { shopId, ...updateData } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id) || !mongoose.Types.ObjectId.isValid(shopId)) {
      return res.status(400).json({ message: 'Invalid ID format' });
    }

    const product = await Product.findOneAndUpdate({ _id: id, shopId }, updateData, { new: true });
    if (!product) {
      return res.status(404).json({ message: 'Product not found for this shop' });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update Product Quantity
exports.updateProductQuantity = async (req, res) => {
  try {
    const { id } = req.params;
    const { quantity, shopId } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id) || !mongoose.Types.ObjectId.isValid(shopId)) {
      return res.status(400).json({ message: 'Invalid ID format' });
    }

    const updatedProduct = await Product.findOneAndUpdate({ _id: id, shopId }, { quantity }, { new: true });
    if (!updatedProduct) {
      return res.status(404).json({ message: 'Product not found for this shop' });
    }

    res.json(updatedProduct);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete Product
exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { shopId } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id) || !mongoose.Types.ObjectId.isValid(shopId)) {
      return res.status(400).json({ message: 'Invalid ID format' });
    }

    const product = await Product.findOneAndDelete({ _id: id, shopId });
    if (!product) {
      return res.status(404).json({ message: 'Product not found for this shop' });
    }

    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Products by Shop
exports.getProductsByShop = async (req, res) => {
  try {
    const { shopId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(shopId)) {
      return res.status(400).json({ message: 'Invalid shopId format' });
    }

    const products = await Product.find({ shopId });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

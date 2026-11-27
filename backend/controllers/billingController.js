const Billing = require("../models/Bill");
const Product = require("../models/Product");
const Shop = require("../models/Shop");
const mongoose = require("mongoose");

exports.processBilling = async (req, res) => {
  try {
    // Destructuring to extract fields from the request body
    const { customerName, customerMobile, productNameOrBarcode, quantity, paymentMethod, shopId } = req.body;

    console.log("Received billing request:", req.body); // Debugging

    if (!mongoose.Types.ObjectId.isValid(shopId)) {
      return res.status(400).json({ error: "Invalid shopId format" });
    }

    // Find the shop details
    const shop = await Shop.findById(shopId);
    if (!shop) {
      return res.status(404).json({ error: "Shop not found" });
    }

    // Find the product within the same shop
    const product = await Product.findOne({
      $or: [{ name: productNameOrBarcode }, { barcode: productNameOrBarcode }],
      shopId,
    });

    if (!product) {
      return res.status(404).json({ error: "Product not found in this shop" });
    }

    // Check if enough quantity is available
    if (product.quantity < quantity) {
      return res.status(400).json({ error: "Insufficient stock" });
    }

    // Calculate total amount
    const totalAmount = product.price * quantity;

    // Create a new billing record
    const newBilling = new Billing({
      customerName,
      customerPhone: customerMobile, // Use customerMobile here
      products: [{ name: product.name, quantity, price: product.price }],
      totalAmount,
      paymentMethod,
      shopId,
    });

    await newBilling.save();

    // Reduce product quantity
    product.quantity -= quantity;
    await product.save();

    // Send response back with the billing details
    res.json({
      billNumber: newBilling._id,
      shopName: shop.shopName || "Unknown Shop",  // Ensure shop name is included
      shopAddress: shop.address || "Unknown Address", 
      customerName,
      customerMobile,
      products: [{ name: product.name, quantity, price: product.price }],
      totalAmount,
      paymentMethod,
      createdAt: newBilling.createdAt,
    });
  } catch (error) {
    console.error("Billing Error:", error);
    res.status(500).json({ error: error.message });
  }
};

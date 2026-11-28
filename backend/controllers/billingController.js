
const mongoose = require("mongoose");
const Bill = require("../models/Bill");
const Product = require("../models/Product");
const Shop = require("../models/Shop");

exports.processBilling = async (req, res) => {
  const updatedProducts = [];

  try {
    const {
      customerName,
      customerPhone,
      shopId,
      products,
      paymentMethod,
    } = req.body || {};

    // Validate the exact fields sent by the frontend
    const missingFields = [];

    if (typeof customerName !== "string" || !customerName.trim()) {
      missingFields.push("customerName");
    }

    if (typeof customerPhone !== "string" || !customerPhone.trim()) {
      missingFields.push("customerPhone");
    }

    if (!shopId) missingFields.push("shopId");

    if (!Array.isArray(products) || products.length === 0) {
      missingFields.push("products");
    }

    if (typeof paymentMethod !== "string" || !paymentMethod.trim()) {
      missingFields.push("paymentMethod");
    }

    if (missingFields.length > 0) {
      return res.status(400).json({
        error: "Missing or invalid billing details",
        missingFields,
      });
    }

    if (!mongoose.Types.ObjectId.isValid(shopId)) {
      return res.status(400).json({
        error: "Invalid shop ID",
      });
    }

    // Confirm that the shop exists
    const shop = await Shop.findById(shopId);

    if (!shop) {
      return res.status(404).json({
        error: "Shop not found. Please log in again.",
      });
    }

    const billProducts = [];
    let totalAmount = 0;

    // Validate and update each product's stock
    for (const item of products) {
      if (
        !item.productId ||
        !mongoose.Types.ObjectId.isValid(item.productId) ||
        !Number.isInteger(Number(item.quantity)) ||
        Number(item.quantity) < 1
      ) {
        throw new Error("Invalid product ID or quantity.");
      }

      const quantity = Number(item.quantity);

      const product = await Product.findOne({
        _id: item.productId,
        shopId,
      });

      if (!product) {
        throw new Error("A selected product was not found in this shop.");
      }

      if (product.quantity < quantity) {
        throw new Error(
          `Insufficient stock for ${product.name}. Available: ${product.quantity}`
        );
      }

      // Reduce stock only if enough stock is still available
      const updatedProduct = await Product.findOneAndUpdate(
        {
          _id: item.productId,
          shopId,
          quantity: { $gte: quantity },
        },
        {
          $inc: { quantity: -quantity },
        },
        { new: true }
      );

      if (!updatedProduct) {
        throw new Error(
          `Stock changed for ${product.name}. Please try again.`
        );
      }

      updatedProducts.push({
        productId: product._id,
        quantity,
      });

      const price = Number(product.price);
      const lineTotal = price * quantity;

      billProducts.push({
        name: product.name,
        quantity,
        price,
      });

      totalAmount += lineTotal;
    }

    // Save the bill
    const bill = new Bill({
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      products: billProducts,
      totalAmount,
      paymentMethod: paymentMethod.trim(),
      shopId,
    });

    await bill.save();

    return res.status(201).json({
      success: true,
      message: "Bill generated successfully",
      billNumber: bill._id,
      shopName: shop.shopName,
      shopAddress: shop.address,
      customerName: bill.customerName,
      customerPhone: bill.customerPhone,
      products: bill.products,
      totalAmount: bill.totalAmount,
      paymentMethod: bill.paymentMethod,
      createdAt: bill.createdAt,
    });

  } catch (error) {
    console.error("BILLING CONTROLLER ERROR:", error);

    // Restore stock if billing failed after stock was reduced
    for (const item of updatedProducts) {
      try {
        await Product.updateOne(
          { _id: item.productId },
          { $inc: { quantity: item.quantity } }
        );
      } catch (rollbackError) {
        console.error("STOCK RESTORE ERROR:", rollbackError);
      }
    }

    return res.status(400).json({
      error: error.message || "Unable to process billing",
    });
  }
};

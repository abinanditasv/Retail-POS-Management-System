const express = require("express");
const { createShop, loginShop } = require("../controllers/shopController");
const Shop = require("../models/Shop");

const router = express.Router();

// Create a new shop
router.post("/create", createShop);

// Login a shop
router.post("/login", loginShop);

// Get shop details by shopId
router.get("/:shopId", async (req, res) => {
  console.log("Fetching shop details for:", req.params.shopId);
  try {
    const shop = await Shop.findById(req.params.shopId);
    if (!shop) {
      console.log("Shop not found in DB");
      return res.status(404).json({ message: "Shop not found" });
    }
    console.log("Shop found:", shop);
    res.json({ name: shop.shopName, address: shop.address });
  } catch (error) {
    console.error("Error fetching shop details:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

module.exports = router;

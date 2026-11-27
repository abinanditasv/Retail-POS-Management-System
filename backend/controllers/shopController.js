const bcrypt = require('bcryptjs');
const Shop = require('../models/Shop');

exports.createShop = async (req, res) => {
  try {
    const { shopName, ownerName, phone, email, password, address } = req.body;
    
    // Check if a shop with the same email already exists
    const existingShop = await Shop.findOne({ email });
    if (existingShop) {
      return res.status(400).json({ message: 'Shop already exists with this email' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newShop = new Shop({ shopName, ownerName, phone, email, password: hashedPassword, address });
    
    await newShop.save();

    // Return shopId along with shopName
    res.status(201).json({ shopId: newShop._id, shopName: newShop.shopName });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const jwt = require("jsonwebtoken");

exports.loginShop = async (req, res) => {
    try {
        const { email, password } = req.body;
        const shop = await Shop.findOne({ email });

        if (!shop || !(await bcrypt.compare(password, shop.password))) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        const token = jwt.sign(
            { id: shop._id, role: "shopOwner" },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN }
        );

        res.status(200).json({ shopId: shop._id, shopName: shop.shopName, token });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


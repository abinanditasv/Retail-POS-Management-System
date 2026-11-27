const User = require("../models/User");
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");

const createUser = async (req, res) => {
    try {
        console.log("📩 Received request:", req.body);
        let { name, email, password, phone, dob, role, shopId } = req.body;

        if (!mongoose.Types.ObjectId.isValid(shopId)) {
            return res.status(400).json({ message: "Invalid shopId format" });
        }

        const existingUser = await User.findOne({ email, shopId }); // Ensure user is unique per shop
        if (existingUser) {
            return res.status(400).json({ message: "User already exists in this shop" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = new User({ name, email, password: hashedPassword, phone, dob, role, shopId });

        await user.save();
        res.status(201).json({ message: "User created successfully", user });
    } catch (error) {
        console.error("❌ Error creating user:", error);
        res.status(500).json({ message: "Error creating user", error: error.message });
    }
};

const jwt = require("jsonwebtoken");

const loginUser = async (req, res) => {
    try {
        const { email, password, shopId, role } = req.body;

        if (!mongoose.Types.ObjectId.isValid(shopId)) {
            return res.status(400).json({ message: "Invalid shopId format" });
        }

        const user = await User.findOne({ email, shopId, role });
        if (!user) {
            return res.status(400).json({ message: "User not found with the specified role in this shop" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        const token = jwt.sign(
            { id: user._id, role: user.role, shopId: user.shopId },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN }
        );

        res.status(200).json({ message: "Login successful", token, role: user.role, shopId: user.shopId });
    } catch (error) {
        res.status(500).json({ message: "Error logging in", error: error.message });
    }
};


module.exports = { createUser, loginUser };

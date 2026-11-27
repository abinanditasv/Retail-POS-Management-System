const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  phone: String,
  dob: Date,
  role: { type: String, enum: ["manager", "cashier"], required: true },
  shopId: { type: mongoose.Schema.Types.ObjectId, ref: "Shop", required: true },
});

module.exports = mongoose.model("User", userSchema);
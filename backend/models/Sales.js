const mongoose = require("mongoose");
const salesSchema = new mongoose.Schema({
  shopId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Shop",
    required: true,
  },
  customerName: {
    type: String,
    required: true,
  },
  customerPhone: {  
    type: String,
    required: true,
  },
  products: [
    {
      name: String, 
      quantity: Number,
    },
  ],
  totalAmount: {
    type: Number,
    required: true,
  },
  paymentMethod: String,  
  createdAt: {  
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Sales", salesSchema);

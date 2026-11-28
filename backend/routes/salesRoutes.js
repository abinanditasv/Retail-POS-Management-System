
const express = require("express");
const mongoose = require("mongoose");
const Bill = require("../models/Bill");

const router = express.Router();

// GET Sales Report
router.get("/report", async (req, res) => {
  try {
    const { from, to, shopId } = req.query;

    // Validate required fields
    if (!from || !to || !shopId) {
      return res.status(400).json({
        success: false,
        message: "From date, To date and Shop ID are required",
      });
    }

    // Validate Shop ID
    if (!mongoose.Types.ObjectId.isValid(shopId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Shop ID",
      });
    }

    // Validate dates
    const startDate = new Date(`${from}T00:00:00.000`);
    const endDate = new Date(`${to}T23:59:59.999`);

    if (
      Number.isNaN(startDate.getTime()) ||
      Number.isNaN(endDate.getTime()) ||
      startDate > endDate
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid date range",
      });
    }

    // Fetch bills from the Bill collection
    const sales = await Bill.find({
      shopId: new mongoose.Types.ObjectId(shopId),
      createdAt: {
        $gte: startDate,
        $lte: endDate,
      },
    }).sort({ createdAt: -1 });

    console.log("Sales Report Request:", {
      shopId,
      from,
      to,
      recordsFound: sales.length,
    });

    return res.status(200).json(sales);

  } catch (error) {
    console.error("Sales Report Database Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch sales report",
      error: error.message,
    });
  }
});

module.exports = router;

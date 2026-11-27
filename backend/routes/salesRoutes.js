const express = require("express");
const Sales = require("../models/Sales");
const router = express.Router();

router.get("/report", async (req, res) => {
  const { from, to, shopId } = req.query;

  if (!from || !to || !shopId) {
    return res.status(400).json({ error: "Missing parameters" });
  }

  try {
    const sales = await Sales.find({
      shopId,
      createdAt: { $gte: new Date(from), $lte: new Date(to) },
    });

    res.json(sales);
  } catch (error) {
    console.error("Database error:", error);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;

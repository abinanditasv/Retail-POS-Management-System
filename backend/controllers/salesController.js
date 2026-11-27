const Sales = require("../models/Sales");

exports.getSalesReport = async (req, res) => {
  try {
    const { shopId, fromDate, toDate } = req.query;

    if (!shopId || !fromDate || !toDate) {
      return res.status(400).json({ message: "Missing required parameters" });
    }

    console.log("Fetching sales report for:", { shopId, fromDate, toDate });

    // Convert date strings to Date objects
    const start = new Date(fromDate);
    const end = new Date(toDate);
    end.setHours(23, 59, 59, 999); // Ensure the entire day is included

    // ✅ Query using `createdAt` instead of `date`
    const sales = await Sales.find({
      shopId,
      createdAt: { $gte: start, $lte: end }, // Updated field name
    });

    console.log("Fetched Sales Data:", sales);

    if (sales.length === 0) {
      return res.status(404).json({ message: "No sales data found for this period." });
    }

    res.json(sales);
  } catch (error) {
    console.error("Error fetching sales report:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

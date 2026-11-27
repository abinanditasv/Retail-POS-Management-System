const express = require('express');
const {
  addProduct,
  getProductsByShop,
  updateProduct,
  updateProductQuantity,
  deleteProduct,
} = require('../controllers/productController');

const router = express.Router();

// Ensure all routes match frontend requests
router.post('/add', addProduct);
router.get('/shop/:shopId', getProductsByShop);
router.put('/update/:id', updateProduct);
router.put('/update-quantity/:id', updateProductQuantity);
router.delete('/delete/:id', deleteProduct);

module.exports = router;

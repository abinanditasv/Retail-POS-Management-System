const express = require('express');
const { processBilling } = require('../controllers/billingController');
const router = express.Router();

router.post('/process', processBilling);

module.exports = router;

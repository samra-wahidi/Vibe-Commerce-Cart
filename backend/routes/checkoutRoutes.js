const express = require('express');
const router = express.Router();
const { processCheckout } = require('../controllers/checkoutController');

/**
 * Checkout Routes
 */

// POST /api/checkout - Process checkout and generate receipt
router.post('/', processCheckout);

module.exports = router;
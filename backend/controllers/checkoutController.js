const Cart = require('../models/cart');
const Product = require('../models/product');

/**
 * @desc    Process checkout (mock payment)
 * @route   POST /api/checkout
 * @access  Public
 */
const processCheckout = async (req, res) => {
  try {
    const { name, email, cartItems } = req.body;

    // Validation
    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: 'Name and email are required'
      });
    }

    if (!cartItems || cartItems.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Cart is empty'
      });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid email format'
      });
    }

    // Calculate total and prepare order items
    let total = 0;
    const orderItems = [];

    for (const item of cartItems) {
      const product = await Product.findById(item.productId);
      
      if (!product) {
        return res.status(404).json({
          success: false,
          message: `Product not found: ${item.productId}`
        });
      }

      // Check stock availability
      if (product.stock < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for ${product.name}. Only ${product.stock} available.`
        });
      }

      const itemTotal = product.price * item.quantity;
      total += itemTotal;

      orderItems.push({
        productId: product._id,
        name: product.name,
        price: product.price,
        quantity: item.quantity,
        subtotal: itemTotal.toFixed(2)
      });

      // Update product stock (optional - simulates real purchase)
      product.stock -= item.quantity;
      if (product.stock === 0) {
        product.inStock = false;
      }
      await product.save();
    }

    // Clear user's cart after successful checkout
    const userId = 'guest-user';
    await Cart.deleteMany({ userId });

    // Generate mock order receipt
    const receipt = {
      orderId: `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      customerName: name,
      customerEmail: email,
      items: orderItems,
      subtotal: total.toFixed(2),
      tax: (total * 0.1).toFixed(2), // 10% tax
      total: (total * 1.1).toFixed(2), // Total with tax
      orderDate: new Date().toISOString(),
      timestamp: new Date().toLocaleString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      status: 'confirmed',
      paymentMethod: 'mock-payment',
      message: 'Your order has been successfully placed!'
    };

    res.status(200).json({
      success: true,
      message: 'Checkout successful',
      data: receipt
    });

  } catch (error) {
    console.error('❌ Error processing checkout:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to process checkout',
      error: error.message
    });
  }
};

module.exports = {
  processCheckout
};
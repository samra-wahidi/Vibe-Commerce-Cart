const mongoose = require('mongoose');

/**
 * Cart Schema Definition
 * Stores individual cart items for users
 */
const cartSchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product', // References the Product model
      required: [true, 'Product ID is required']
    },
    quantity: {
      type: Number,
      required: [true, 'Quantity is required'],
      min: [1, 'Quantity must be at least 1'],
      default: 1
    },
    userId: {
      type: String,
      default: 'guest-user', // Mock user ID for this assignment
      required: true
    }
  },
  {
    timestamps: true
  }
);

// Prevent duplicate products in cart for the same user
cartSchema.index({ productId: 1, userId: 1 }, { unique: true });

const Cart = mongoose.model('Cart', cartSchema);

module.exports = Cart;
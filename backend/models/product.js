const mongoose = require('mongoose');

/**
 * Product Schema Definition
 * Defines the structure of product documents in MongoDB
 */
const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
      maxlength: [100, 'Product name cannot exceed 100 characters']
    },
    price: {
      type: Number,
      required: [true, 'Product price is required'],
      min: [0, 'Price cannot be negative']
    },
    description: {
      type: String,
      required: [true, 'Product description is required'],
      maxlength: [500, 'Description cannot exceed 500 characters']
    },
    image: {
      type: String,
      required: [true, 'Product image URL is required']
    },
    category: {
      type: String,
      required: true,
      enum: ['Electronics', 'Clothing','Fashion', 'Books', 'Home', 'Sports', 'Toys']
    },
    stock: {
      type: Number,
      required: true,
      min: [0, 'Stock cannot be negative'],
      default: 0
    },
    inStock: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true // Adds createdAt and updatedAt fields automatically
  }
);

// Create and export the Product model
const Product = mongoose.model('Product', productSchema);

module.exports = Product;
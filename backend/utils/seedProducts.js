require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/product');
const connectDB = require('../config/db');

// Debug: Check if environment variables are loaded
console.log('🔍 Checking environment variables...');
console.log('MongoDB URI exists:', !!process.env.MONGODB_URI);
console.log('MongoDB URI starts with:', process.env.MONGODB_URI ? process.env.MONGODB_URI.substring(0, 20) + '...' : 'UNDEFINED');

if (!process.env.MONGODB_URI) {
  console.error('❌ ERROR: MONGODB_URI is not defined in .env file');
  console.error('📝 Make sure you have a .env file in the backend folder with MONGODB_URI set');
  process.exit(1);
}

/**
 * Mock products data
 * 10 sample products for e-commerce store
 */
const products = [
  {
    name: 'Wireless Bluetooth Headphones',
    price: 79.99,
    description: 'Premium noise-cancelling headphones with 30-hour battery life',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    category: 'Electronics',
    stock: 50
  },
  {
    name: 'Smart Watch Pro',
    price: 299.99,
    description: 'Advanced fitness tracking with heart rate monitor and GPS',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
    category: 'Electronics',
    stock: 30
  },
  {
    name: 'Classic Denim Jacket',
    price: 89.99,
    description: 'Vintage-style denim jacket, perfect for any season',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500',
    category: 'Clothing',
    stock: 100
  },
  {
    name: 'Running Shoes - Air Max',
    price: 129.99,
    description: 'Lightweight running shoes with superior cushioning',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
    category: 'Sports',
    stock: 75
  },
  {
    name: 'Leather Backpack',
    price: 149.99,
    description: 'Genuine leather backpack with laptop compartment',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
    category: 'Fashion',
    stock: 40
  },
  {
    name: 'Portable Power Bank 20000mAh',
    price: 49.99,
    description: 'High-capacity power bank with fast charging support',
    image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500',
    category: 'Electronics',
    stock: 200
  },
  {
    name: 'Yoga Mat Premium',
    price: 39.99,
    description: 'Extra thick non-slip yoga mat with carrying strap',
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500',
    category: 'Sports',
    stock: 150
  },
  {
    name: 'Coffee Maker Deluxe',
    price: 199.99,
    description: 'Programmable coffee maker with built-in grinder',
    image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500',
    category: 'Home',
    stock: 25
  },
  {
    name: 'Wireless Gaming Mouse',
    price: 69.99,
    description: 'RGB gaming mouse with adjustable DPI and programmable buttons',
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500',
    category: 'Electronics',
    stock: 80
  },
  {
    name: 'Stainless Steel Water Bottle',
    price: 24.99,
    description: 'Insulated water bottle keeps drinks cold for 24 hours',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500',
    category: 'Sports',
    stock: 300
  }
];

/**
 * Seed database with products
 * Run this script with: npm run seed
 */
const seedProducts = async () => {
  try {
    // Connect to database
    await connectDB();

    // Clear existing products
    await Product.deleteMany({});
    console.log('🗑️  Cleared existing products');

    // Insert new products
    await Product.insertMany(products);
    console.log('✅ Successfully seeded 10 products');

    // Display products
    console.log('\n📦 Products added:');
    products.forEach((product, index) => {
      console.log(`${index + 1}. ${product.name} - $${product.price}`);
    });

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

// Run the seed function
seedProducts();
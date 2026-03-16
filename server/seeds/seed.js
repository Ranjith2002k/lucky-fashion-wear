const mongoose = require('mongoose');
const dotenv = require('dotenv');

const User = require('../models/User');
const Category = require('../models/Category');
const Product = require('../models/Product');
const connectDB = require('../config/db');

dotenv.config();

const seedData = async () => {
  await connectDB();

  // Clear existing data (WARNING: this will delete existing data)
  await User.deleteMany();
  await Category.deleteMany();
  await Product.deleteMany();

  // Create an admin user
  const adminUser = await User.create({
    name: 'Admin',
    email: 'admin@luckyfashionwear.com',
    password: 'Admin123!',
    role: 'admin',
  });

  // Create categories
  const categories = await Category.insertMany([
    { name: 'Sneakers', description: 'Comfortable and stylish footwear' },
    { name: 'Jeans', description: 'Denim pants for everyday wear' },
    { name: 'Accessories', description: 'Bags, hats, and more' },
  ]);

  // Create products
  const products = [
    {
      name: 'White Sneakers',
      description: 'Classic white sneakers with a comfortable fit.',
      price: 79.99,
      category: categories[0]._id,
      images: ['https://via.placeholder.com/600x600?text=White+Sneakers'],
      stock: 20,
    },
    {
      name: 'Blue Jeans',
      description: 'Slim-fit blue jeans with stretch.',
      price: 59.99,
      category: categories[1]._id,
      images: ['https://via.placeholder.com/600x600?text=Blue+Jeans'],
      stock: 15,
    },
    {
      name: 'Leather Belt',
      description: 'Genuine leather belt with adjustable buckle.',
      price: 29.99,
      category: categories[2]._id,
      images: ['https://via.placeholder.com/600x600?text=Leather+Belt'],
      stock: 30,
    },
  ];

  await Product.insertMany(products);

  console.log('✅ Database seeded successfully.');
  console.log('Admin user: admin@luckyfashionwear.com / Admin123!');
  mongoose.connection.close();
};

seedData().catch((error) => {
  console.error('Seeding error:', error);
  process.exit(1);
});

require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const User = require('../models/User');
const Category = require('../models/Category');
const Product = require('../models/Product');

const run = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected for seeding');

  // Create admin
  const email = process.env.ADMIN_SEED_EMAIL || 'admin@medistore.com';
  const password = process.env.ADMIN_SEED_PASSWORD || 'password123';
  const existing = await User.findOne({ email });
  if (!existing) {
    const hash = await bcrypt.hash(password, 10);
    await User.create({ email, passwordHash: hash, role: 'admin' });
    console.log('Admin user created:', email, 'password:', password);
  } else {
    console.log('Admin exists:', email);
  }

  // Sample categories
  await Category.deleteMany({});
  const categories = await Category.create([
    { name: 'Pain Relief' },
    { name: 'Cough & Cold' },
    { name: 'Supplements' }
  ]);
  console.log('Categories seeded');

  // Sample products
  await Product.deleteMany({});
  await Product.create([
    { name: 'Paracetamol 500mg', price: 1.5, description: 'Pain reliever', category: categories[0]._id },
    { name: 'Cough Syrup 100ml', price: 3.0, description: 'For coughs', category: categories[1]._id },
    { name: 'Vitamin C 100mg', price: 5.0, description: 'Immunity booster', category: categories[2]._id }
  ]);
  console.log('Products seeded');

  process.exit(0);
};

run().catch(err => { console.error(err); process.exit(1); });

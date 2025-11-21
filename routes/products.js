const express = require('express');
const Product = require('../models/Product');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/', async (req, res) => {
  const products = await Product.find().populate('category');
  res.json(products);
});

router.get('/:id', async (req, res) => {
  const p = await Product.findById(req.params.id).populate('category');
  res.json(p);
});

router.get('/by-category/:categoryId', async (req, res) => {
  const list = await Product.find({ category: req.params.categoryId }).populate('category');
  res.json(list);
});

router.post('/', auth, async (req, res) => {
  const { name, price, description, image, category } = req.body;
  const p = new Product({ name, price, description, image, category });
  await p.save();
  res.json(p);
});

router.put('/:id', auth, async (req, res) => {
  const p = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(p);
});

router.delete('/:id', auth, async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

module.exports = router;

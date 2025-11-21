const express = require('express');
const Category = require('../models/Category');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/', async (req, res) => {
  const cats = await Category.find().sort({ createdAt: -1 });
  res.json(cats);
});

router.post('/', auth, async (req, res) => {
  const { name, image } = req.body;
  const cat = new Category({ name, image });
  await cat.save();
  res.json(cat);
});

router.put('/:id', auth, async (req, res) => {
  const cat = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(cat);
});

router.delete('/:id', auth, async (req, res) => {
  await Category.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

module.exports = router;

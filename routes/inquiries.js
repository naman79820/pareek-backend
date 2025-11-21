const express = require('express');
const Inquiry = require('../models/Inquiry');
const { sendWhatsAppMessage } = require('../utils/whatsapp');
const { sendOrderEmail } = require('../utils/email');
const auth = require('../middleware/auth');

const router = express.Router();

// POST /api/inquiries
router.post('/', async (req, res) => {
  try {
    const data = req.body;
    const inquiry = new Inquiry(data);
    await inquiry.save();
    // Notify
    try { await sendWhatsAppMessage(inquiry); } catch (e) { console.warn('WhatsApp failed', e.message); }
    try { await sendOrderEmail(inquiry); } catch (e) { console.warn('Email failed', e.message); }
    res.json({ ok: true, inquiry });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/inquiries (admin)
router.get('/', auth, async (req, res) => {
  const list = await Inquiry.find().sort({ createdAt: -1 });
  res.json(list);
});

router.get('/:id', auth, async (req, res) => {
  const one = await Inquiry.findById(req.params.id);
  res.json(one);
});

module.exports = router;

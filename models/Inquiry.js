const mongoose = require('mongoose');

const inquirySchema = new mongoose.Schema({
  name: String,
  phone: String,
  address: String,
  message: String,
  items: [{
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    name: String,
    price: Number,
    quantity: Number
  }],
  totalAmount: Number
}, { timestamps: true });

module.exports = mongoose.model('Inquiry', inquirySchema);

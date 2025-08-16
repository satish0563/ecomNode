const mongoose = require('mongoose');

const productCatSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  price: {
    type: Number,
    required: true
  },
  image: {
    type: String,
    default: ''
  },
  description: {
    type: String,
    default: ''
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: true
  },
  rating: {
    rate: Number,
    count: Number
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('ProductCat', productCatSchema);

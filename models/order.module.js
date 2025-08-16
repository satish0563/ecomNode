const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  items: Array,
  total: Number,
  date: Date,
  user: Object,
});

module.exports = mongoose.model("Order", orderSchema);

const OrderHistorySchema = require('../models/orderHistory.module');
exports.getOrders = async (req, res) => {
  try {
    const userId = req.params.userId;
    console.log('userid',userId);
    const orders = await OrderHistorySchema.find({ 'user.userId': userId});
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching orders', error: err });
  }
};
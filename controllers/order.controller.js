// POST /api/order
const Order =require('../models/order.module');
exports.createOrder = async (req, res) => {
  console.log('42432532');
   try {
    const order = new Order(req.body);
    await order.save();
    res.status(201).json({ message: 'Order placed successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to place order', error: err });
  }
}
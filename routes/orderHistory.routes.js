const express =require('express');
const router =express.Router();
const {getOrders} =require('../controllers/orderHistory.controller')

router.get('/:userId', getOrders)
module.exports = router;
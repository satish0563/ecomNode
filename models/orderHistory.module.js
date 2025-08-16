const mongoose = require("mongoose");

const orderHistorySchema = new mongoose.Schema({
    items: Array,
    total: Number,
    date:Date,
    user:Object
    
});
module.exports =mongoose.model('orders',orderHistorySchema);
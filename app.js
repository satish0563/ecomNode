const express = require('express');
const cors = require('cors');
const productRoutes = require('./routes/product.routes');
const orderHistoryRoutes = require('./routes/orderHistory.routes');
const orderRoutes = require('./routes/order.routes');
const categoryRoutes =require('./routes/category.routes');
const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/orders/user', orderHistoryRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/auth', require('./routes/auth'));
app.use('/api/categories', require('./routes/category.routes'));
app.use('/api/productCat', require('./routes/productproductCat.routes'));
module.exports = app;

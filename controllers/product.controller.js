const Product = require('../models/product.model');

// GET /api/products
exports.getAllProducts = async (req, res) => {
  const products = await Product.find();
  res.json(products);
};

// GET /api/products/:id
exports.getProductById = async (req, res) => {
    console.log("111111",req.params.id);
  const product = await Product.findById(req.params.id);
  console.log("88888",product);
  product ? res.json(product) : res.status(404).json({ message: 'Not found' });
};

// POST /api/products
exports.createProduct = async (req, res) => {
  const product = new Product(req.body);
  const saved = await product.save();
  res.status(201).json(saved);
};

const Product = require('../models/productCat.model');
const Category = require('../models/category.model');

// ✅ Add a new product based on category slug
exports.createProduct = async (req, res) => {
  try {
    const { title, price, image, description, category, rating } = req.body;
     console.log("req.body==",req.body);
    const categoryValue = await Category.findOne({ slug: category });
    console.log("category==",categoryValue);
    if (!categoryValue) {
      return res.status(404).json({ message: 'Category not found' });
    }

    const product = new Product({
      title,
      price,
      image,
      description,
      category: categoryValue._id,
      rating
    });

    const saved = await product.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: 'Product creation failed', error: err.message });
  }
};

// ✅ Get all products (with category populated)
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().populate('category', 'name slug');
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch products' });
  }
};

// ✅ Get products by category slug
exports.getProductsByCategorySlug = async (req, res) => {
  try {
    const slug = req.params.slug;
    const category = await Category.findOne({ slug });
    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    const products = await Product.find({ category: category._id }).populate('category', 'name slug');
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch category products', error: err.message });
  }
};

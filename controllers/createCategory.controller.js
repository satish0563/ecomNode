const Category = require('../models/category.model');

exports.createCategory = async (req, res) => {
  try {
    const { name, slug } = req.body;
    const category = new Category({ name, slug });
    const saved = await category.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: 'Failed to create category', error: err.message });
  }
};

const express = require('express');
const router = express.Router();
const productController = require('../controllers/productCat.controller');

router.post('/', productController.createProduct); // POST product by categorySlug
router.get('/', productController.getAllProducts); // GET all
router.get('/category/:slug', productController.getProductsByCategorySlug); // GET by category

module.exports = router;

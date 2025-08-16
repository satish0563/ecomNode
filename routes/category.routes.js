const express =require('express');
const router = express.Router();
const {createCategory} =require('../controllers/createCategory.controller')

router.post('/',createCategory)
module.exports = router;
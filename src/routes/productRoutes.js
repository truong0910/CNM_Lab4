const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

router.get('/', productController.renderHome);
router.get('/add', productController.renderAdd);
router.post('/add', productController.create);
router.get('/edit/:id', productController.renderEdit);
router.post('/edit/:id', productController.update);
router.get('/delete/:id', productController.delete); // Using GET for simplicity in HTML link without client-side JS/Forms method override

module.exports = router;

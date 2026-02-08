const productModel = require('../models/productModel');

const renderHome = async (req, res) => {
    try {
        const products = await productModel.getAllProducts();
        res.render('index', { products });
    } catch (err) {
        res.status(500).send(err.message);
    }
};

const renderAdd = (req, res) => {
    res.render('add');
};

const renderEdit = async (req, res) => {
    try {
        const product = await productModel.getProductById(req.params.id);
        if (!product) {
            return res.status(404).send('Product not found');
        }
        res.render('edit', { product });
    } catch (err) {
        res.status(500).send(err.message);
    }
};

const create = async (req, res) => {
    try {
        const { name, price, url_image } = req.body;
        await productModel.createProduct({ name, price: Number(price), url_image });
        res.redirect('/');
    } catch (err) {
        res.status(500).send(err.message);
    }
};

const update = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, price, url_image } = req.body;
        await productModel.updateProduct(id, { name, price: Number(price), url_image });
        res.redirect('/');
    } catch (err) {
        res.status(500).send(err.message);
    }
};

const deleteProd = async (req, res) => {
    try {
        const { id } = req.params;
        await productModel.deleteProduct(id);
        res.redirect('/');
    } catch (err) {
        res.status(500).send(err.message);
    }
};

module.exports = {
    renderHome,
    renderAdd,
    renderEdit,
    create,
    update,
    delete: deleteProd
};

const Product = require('../models/Product');

module.exports.getAll = async (req, res) => {
    try {
        const products = await Product.find();
        res.status(200).json({ success: true, data: products });
    } catch (error) {
        res.status(500).json({ success: false, error: { message: error.message } });
    }
};

module.exports.getById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({
                success: false,
                error: { message: 'Product not found' }
            });
        }

        res.status(200).json({ success: true, data: product });
    } catch (error) {
        res.status(500).json({ success: false, error: { message: error.message } });
    }
};

module.exports.create = async (req, res) => {
    try {
        const product = await Product.create({
            title: req.body.title,
            sku: req.body.sku,
            price: req.body.price,
            categoryId: req.body.categoryId,
            description: req.body.description
        });

        res.status(201).json({ success: true, data: product });
    } catch (error) {
        res.status(500).json({ success: false, error: { message: error.message } });
    }
};

module.exports.update = async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            {
                $set: {
                    title: req.body.title,
                    sku: req.body.sku,
                    price: req.body.price,
                    categoryId: req.body.categoryId,
                    description: req.body.description
                }
            },
            { new: true, runValidators: true }
        );

        if (!product) {
            return res.status(404).json({
                success: false,
                error: { message: 'Product not found' }
            });
        }

        res.status(200).json({ success: true, data: product });
    } catch (error) {
        res.status(500).json({ success: false, error: { message: error.message } });
    }
};

module.exports.remove = async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if (!product) {
            return res.status(404).json({
                success: false,
                error: { message: 'Product not found' }
            });
        }

        res.status(200).json({ success: true, data: product });
    } catch (error) {
        res.status(500).json({ success: false, error: { message: error.message } });
    }
};

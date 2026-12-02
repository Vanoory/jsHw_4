const Category = require('../models/Category');
const Product = require('../models/Product');

module.exports.getAll = async (req, res) => {
    try {
        const categories = await Category.find();
        res.status(200).json({ success: true, data: categories });
    } catch (error) {
        res.status(500).json({ success: false, error: { message: error.message } });
    }
};

module.exports.getById = async (req, res) => {
    try {
        const category = await Category.findById(req.params.id);
        if (!category) {
            return res.status(404).json({
                success: false,
                error: { message: 'Category not found' }
            });
        }

        res.status(200).json({ success: true, data: category });
    } catch (error) {
        res.status(500).json({ success: false, error: { message: error.message } });
    }
};

module.exports.create = async (req, res) => {
    try {
        const category = await Category.create({
            name: req.body.name,
            slug: req.body.slug
        });

        res.status(201).json({ success: true, data: category });
    } catch (error) {
        res.status(500).json({ success: false, error: { message: error.message } });
    }
};

module.exports.update = async (req, res) => {
    try {
        const category = await Category.findByIdAndUpdate(
            req.params.id,
            { $set: { name: req.body.name, slug: req.body.slug } },
            { new: true, runValidators: true }
        );

        if (!category) {
            return res.status(404).json({
                success: false,
                error: { message: 'Category not found' }
            });
        }

        res.status(200).json({ success: true, data: category });
    } catch (error) {
        res.status(500).json({ success: false, error: { message: error.message } });
    }
};

module.exports.remove = async (req, res) => {
    try {
        const category = await Category.findByIdAndDelete(req.params.id);
        if (!category) {
            return res.status(404).json({
                success: false,
                error: { message: 'Category not found' }
            });
        }

        await Product.deleteMany({ categoryId: category._id });
        res.status(200).json({ success: true, data: category });
    } catch (error) {
        res.status(500).json({ success: false, error: { message: error.message } });
    }
};

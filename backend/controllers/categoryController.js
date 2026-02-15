const { getDB, saveDB } = require('../config/db');
const { v4: uuidv4 } = require('uuid');

exports.getCategories = (req, res) => {
    const db = getDB();
    res.json(db.categories || []);
};

exports.createCategory = (req, res) => {
    const db = getDB();
    const { name } = req.body;

    if (!name) {
        return res.status(400).json({ message: 'Category name is required' });
    }

    const slug = name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');

    // Check duplicates
    if (db.categories.some(c => c.slug === slug)) {
        return res.status(400).json({ message: 'Category already exists' });
    }

    const newCategory = {
        id: uuidv4(),
        name,
        slug
    };

    db.categories.push(newCategory);
    saveDB(db);
    res.status(201).json(newCategory);
};

exports.deleteCategory = (req, res) => {
    const db = getDB();
    const { id } = req.params;

    const initialLength = db.categories.length;
    db.categories = db.categories.filter(c => c.id !== id);

    if (db.categories.length === initialLength) {
        return res.status(404).json({ message: 'Category not found' });
    }

    saveDB(db);
    res.json({ message: 'Category deleted' });
};

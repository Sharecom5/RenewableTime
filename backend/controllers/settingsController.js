const { getDB, saveDB } = require('../config/db');

exports.getSettings = (req, res) => {
    try {
        res.json(getDB().settings);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.updateSettings = (req, res) => {
    try {
        const db = getDB();
        db.settings = { ...db.settings, ...req.body };
        saveDB(db);
        res.json(db.settings);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

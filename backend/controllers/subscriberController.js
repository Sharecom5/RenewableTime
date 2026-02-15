const { getDB, saveDB } = require('../config/db');

exports.getSubscribers = (req, res) => {
    try {
        const subscribers = getDB().subscribers || [];
        res.json(subscribers.sort((a, b) => new Date(b.date) - new Date(a.date)));
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.addSubscriber = (req, res) => {
    try {
        const { email } = req.body;
        if (!email) return res.status(400).json({ message: 'Email is required' });

        const db = getDB();
        if (!db.subscribers) db.subscribers = [];

        // Check if already exists
        if (db.subscribers.find(s => s.email.toLowerCase() === email.toLowerCase())) {
            return res.status(400).json({ message: 'Email already subscribed' });
        }

        const newSubscriber = {
            id: Date.now().toString(),
            email: email.toLowerCase(),
            date: new Date().toISOString()
        };

        db.subscribers.push(newSubscriber);
        saveDB(db);
        res.status(201).json(newSubscriber);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.deleteSubscriber = (req, res) => {
    try {
        const db = getDB();
        const { id } = req.params;
        db.subscribers = (db.subscribers || []).filter(s => s.id !== id);
        saveDB(db);
        res.json({ message: 'Subscriber removed' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

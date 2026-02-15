const { getDB, saveDB } = require('../config/db');

exports.getAds = (req, res) => {
    try {
        const db = getDB();

        // 1. Check Global Ads Toggle
        if (db.settings && db.settings.adsEnabled === false) {
            return res.json([]);
        }

        // 2. Fetch Ads (Filter based on query)
        let ads = db.ads;

        // Only filter by isActive if NOT explicitly requested to include inactive
        if (req.query.includeInactive !== 'true') {
            ads = ads.filter(a => a.isActive);
        }

        // 3. Optional Position Filtering
        const { position } = req.query;
        if (position) {
            ads = ads.filter(a => a.position === position);
        }

        res.json(ads);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.createAd = (req, res) => {
    try {
        const db = getDB();
        const adData = { ...req.body, _id: Date.now().toString(), isActive: true };

        if (req.file) {
            adData.imageUrl = `http://localhost:5000/uploads/${req.file.filename}`;
        }

        db.ads.push(adData);
        saveDB(db);
        res.status(201).json(adData);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

exports.updateAd = (req, res) => {
    try {
        const db = getDB();
        const index = db.ads.findIndex(a => a._id === req.params.id);
        if (index === -1) return res.status(404).json({ message: 'Ad not found' });

        const updatedAd = { ...db.ads[index], ...req.body };

        if (req.file) {
            updatedAd.imageUrl = `http://localhost:5000/uploads/${req.file.filename}`;
        }

        db.ads[index] = updatedAd;
        saveDB(db);
        res.json(db.ads[index]);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

exports.deleteAd = (req, res) => {
    try {
        const db = getDB();
        db.ads = db.ads.filter(a => a._id !== req.params.id);
        saveDB(db);
        res.json({ message: 'Ad deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

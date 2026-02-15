const { getDB, saveDB } = require('../config/db');
const emailService = require('../services/emailService');

exports.submitContact = async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;
        if (!name || !email || !message) {
            return res.status(400).json({ message: 'Name, email, and message are required' });
        }

        const db = getDB();
        if (!db.contacts) db.contacts = [];

        const newContact = {
            id: Date.now().toString(),
            name,
            email,
            subject: subject || 'No Subject',
            message,
            date: new Date().toISOString(),
            status: 'new' // new, read, replied
        };

        db.contacts.push(newContact);
        saveDB(db);

        // Send email notifications (async, don't block response)
        Promise.all([
            emailService.sendAdminNotification(newContact),
            emailService.sendUserConfirmation(newContact)
        ]).then(([adminResult, userResult]) => {
            console.log('📧 Email notifications:', { adminResult, userResult });
        }).catch(err => {
            console.error('📧 Email notification error:', err);
        });

        res.status(201).json({ message: 'Message received successfully', id: newContact.id });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getContacts = (req, res) => {
    try {
        const db = getDB();
        const contacts = db.contacts || [];
        res.json(contacts.sort((a, b) => new Date(b.date) - new Date(a.date)));
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

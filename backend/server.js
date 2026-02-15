const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');
require('dotenv').config();

const PORT = 5000;
const app = express();

// Middleware
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use(cors({
    origin: [
        'http://localhost:5173',
        'https://thebharatmirror.com',
        'https://admin.thebharatmirror.com',
        'https://www.thebharatmirror.com'
    ],
    credentials: true
}));
app.use(helmet());
app.use(morgan('dev'));

console.log('✅ Local JSON Database in use');

// Routes
const postRoutes = require('./routes/postRoutes');
const adRoutes = require('./routes/adRoutes');
const settingsRoutes = require('./routes/settingsRoutes');
const subscriberRoutes = require('./routes/subscriberRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const contactRoutes = require('./routes/contactRoutes');

app.use('/api/posts', postRoutes);
app.use('/api/ads', adRoutes);
app.use('/api/settings', settingsRoutes);
app.use('/api/subscribers', subscriberRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/contact', contactRoutes);

app.get('/', (req, res) => {
    res.send('Bharat Mirror API is running...');
});

// Global Error Handler
app.use((err, req, res, next) => {
    console.error('SERVER ERROR:', err);

    if (err.name === 'MulterError') {
        return res.status(400).json({
            message: err.message,
            code: err.code
        });
    }

    res.status(err.status || 500).json({
        message: err.message || 'Internal Server Error',
        error: process.env.NODE_ENV === 'development' ? err : {}
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

// Demo mode - no database required!
const DEMO_MODE = true;

// Import routes
const bookingRoutes = require('./routes/bookings');
const adminRoutes = require('./routes/admin');
const hallRoutes = require('./routes/halls');

// Initialize express app
const app = express();

// Connect to MongoDB only if not in demo mode
if (!DEMO_MODE) {
    const connectDB = require('./config/db');
    connectDB();
} else {
    console.log('\n⚠️  RUNNING IN DEMO MODE - No database required!\n');
}

// Middleware
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files (uploaded images)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/bookings', bookingRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/halls', hallRoutes);

// Health check route
app.get('/api/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Hall Booking API is running',
        college: process.env.COLLEGE_NAME,
        mode: DEMO_MODE ? 'DEMO (No Database)' : 'Production'
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);

    // Multer errors
    if (err.name === 'MulterError') {
        if (err.code === 'LIMIT_FILE_SIZE') {
            return res.status(400).json({
                success: false,
                message: 'File size too large. Maximum size is 5MB per image.'
            });
        }
        if (err.code === 'LIMIT_FILE_COUNT') {
            return res.status(400).json({
                success: false,
                message: 'Too many files. Maximum 5 images allowed.'
            });
        }
    }

    res.status(500).json({
        success: false,
        message: err.message || 'Internal server error'
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`\n🚀 Server running on port ${PORT}`);
    console.log(`🏛️  ${process.env.COLLEGE_NAME}`);
    console.log(`📍 Environment: ${process.env.NODE_ENV || 'development'}`);
    if (DEMO_MODE) {
        console.log(`\n✨ DEMO MODE ACTIVE - Using mock data`);
        console.log(`   Frontend: http://localhost:5173`);
        console.log(`   Backend:  http://localhost:${PORT}\n`);
    }
});

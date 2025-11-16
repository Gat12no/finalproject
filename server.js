// Simple ZHIMPA ZHIMPA Backend
console.log('🟢 Starting server...');

const express = require('express');
const app = express();
const PORT = 3000;

console.log('✅ Express loaded');

// Middleware
app.use(express.json());
app.use(express.static('../'));

// Routes
app.get('/', (req, res) => {
    console.log('📨 Homepage request received');
    res.json({ 
        message: '🎉 ZHIMPA ZHIMPA Backend is WORKING!',
        status: 'OK',
        time: new Date().toISOString()
    });
});

app.post('/login', (req, res) => {
    console.log('🔐 Login attempt:', req.body);
    res.json({ 
        success: true,
        message: 'Login successful!',
        user: { name: 'Test User', email: req.body.username }
    });
});

app.post('/register', (req, res) => {
    console.log('📝 Register attempt:', req.body);
    res.json({ 
        success: true, 
        message: 'Registration successful!',
        user: { name: 'New User', email: req.body.username }
    });
});

// Start server
app.listen(PORT, () => {
    console.log('🚀 SERVER STARTED SUCCESSFULLY!');
    console.log(`📍 Port: ${PORT}`);
    console.log(`🌐 Test: http://localhost:${PORT}/`);
    console.log('⏰ Server is running and waiting for requests...');
});

console.log('🟡 Server setup complete - about to start listening...');
const express = require('express');
const cors = require('cors');
const session = require('express-session');

const app = express();

// Middlewares
app.use(express.json());
app.use(cors({
    origin: 'http://localhost:3000', // Frontend port
    credentials: true
}));
app.use(session({
    secret: 'attendance_secret_2026',
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false }
}));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/employees', require('./routes/employees'));
app.use('/api/attendance', require('./routes/attendance'));

// Test route
app.get('/', (req, res) => {
    res.json({ message: 'نظام الحضور يعمل ✅' });
});

app.listen(3000, () => {
    console.log('🚀 الخادم يعمل على http://localhost:3000');
});
const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const bcrypt = require('bcryptjs');
const cors = require('cors');
const multer = require('multer');
const path = require('path');

const app = express();

// Middleware
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true  // important for cookies/session
}));
app.use(express.json());
app.use('/uploads', express.static('uploads'));
app.use(session({
  secret: 'your_secret_key',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false, maxAge: 24 * 60 * 60 * 1000 }
}));

// Database connection
mongoose.connect('mongodb://localhost:27017/rentstate', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// Models
const User = require('./models/User');
const Property = require('./models/Property');
const Comment = require('./models/Comment');

// Create admin user (run once)
async function createAdmin() {
  const adminExists = await User.findOne({ username: 'himanshu@1234' });
  if (!adminExists) {
    const hashedPassword = await bcrypt.hash('1234567890', 10);
    await User.create({
      username: 'himanshu@1234',
      password: hashedPassword,
      role: 'admin',
      name: 'Himanshu Admin'
    });
    console.log('Admin user created');
  }
}
createAdmin();

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/properties', require('./routes/properties'));
app.use('/api/comments', require('./routes/comments.js'));

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
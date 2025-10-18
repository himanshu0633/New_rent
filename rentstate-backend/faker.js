// backend/server.js
const express = require('express');
const mongoose = require('mongoose');
const propertyRoutes = require('./routes/properties');

const app = express();

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/your_database_name', { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('Error connecting to MongoDB:', err));

// Middleware
app.use(express.json());

// Routes
app.use('/api', propertyRoutes);

// Start the server
app.listen(5000, () => {
  console.log('Server is running on port 5000');
});

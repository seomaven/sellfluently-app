require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Import Routes
const productRoutes = require('./routes/products');
const mvpRoutes = require('./routes/mvpRoutes'); // <--- The new MVP routes

// Initialize Express App
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use((req, res, next) => {
  console.log(req.path, req.method);
  next();
});

// Use Routes
app.use('/api/products', productRoutes);
app.use('/api/mvp', mvpRoutes); // <--- The new MVP endpoint

// Database Connection & Server Start
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(process.env.PORT, () => {
      console.log('Connected to DB & Server running on port', process.env.PORT);
    });
  })
  .catch((error) => {
    console.log(error);
  });
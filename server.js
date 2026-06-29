const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

// Test route
app.get('/', (req, res) => {
  res.send('ShopEZ Backend is running!');
});

// Connect to MongoDB first, then start server
mongoose.connect(process.env.MONGO_URI, {
  serverSelectionTimeoutMS: 5000,
  family: 4
})
  .then(() => {
    console.log('MongoDB connected!');

    // Routes (loaded after connection)
    const productRoutes = require('./routes/products');
    app.use('/api/products', productRoutes);

    const orderRoutes = require('./routes/orders');
    app.use('/api/orders', orderRoutes);

    app.listen(process.env.PORT || 5000, () => {
      console.log('Server running on port 5000');
    });
  })
  .catch(err => console.log(err));
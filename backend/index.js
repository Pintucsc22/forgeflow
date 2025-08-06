// Import required packages
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

// Initialize environment variables
dotenv.config();

// Create Express app
const app = express();

// Middleware to parse JSON and enable CORS
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB Connected'))
.catch(err => console.error(err));

// Import Routes
const productionRoutes = require('./routes/productionRoutes');
const rawMaterialRoutes = require('./routes/rawMaterialRoutes');
const salesRoutes = require('./routes/salesRoutes');

// Use Routes
app.use('/api/production', productionRoutes);
app.use('/api/rawmaterials', rawMaterialRoutes);
app.use('/api/sales', salesRoutes);

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

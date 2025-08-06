const mongoose = require('mongoose');

const rawMaterialSchema = new mongoose.Schema({
  name: String,
  stockLevel: Number,
  lastUpdated: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('RawMaterial', rawMaterialSchema);

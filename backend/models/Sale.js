const mongoose = require('mongoose');

const saleSchema = new mongoose.Schema({
  date: {
    type: Date,
    default: Date.now
  },
  unitsSold: Number,
  revenue: Number
});

module.exports = mongoose.model('Sale', saleSchema);

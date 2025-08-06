const mongoose = require('mongoose');

const machineSchema = new mongoose.Schema({
  name: String,
  status: {
    type: String,
    enum: ['Running', 'Idle', 'Maintenance'],
    default: 'Idle'
  },
  outputToday: {
    type: Number,
    default: 0
  },
  efficiency: {
    type: Number,
    default: 0
  }
});

module.exports = mongoose.model('Machine', machineSchema);

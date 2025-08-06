const Machine = require('../models/Machine');

exports.getMachines = async (req, res) => {
  try {
    const machines = await Machine.find();
    res.json(machines);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateMachine = async (req, res) => {
  try {
    const { id } = req.params;
    const machine = await Machine.findByIdAndUpdate(id, req.body, { new: true });
    res.json(machine);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

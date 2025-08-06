const RawMaterial = require('../models/RawMaterial');

exports.getStock = async (req, res) => {
  try {
    const stock = await RawMaterial.find();
    res.json(stock);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateStock = async (req, res) => {
  try {
    const { id } = req.params;
    const material = await RawMaterial.findByIdAndUpdate(id, req.body, { new: true });
    res.json(material);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const mongoose = require('mongoose');

const worldvectorsSchema = new mongoose.Schema({
  name: String,
  p_id: String,
  alphabet: String,
  brand_url: String,
  pictures: [String],
  created_at: Date,
  updated_at: Date,
  download_count: { type: Number, default: 0 },
  download_time: Date,
}, { collection: 'worldvectors' });

const Worldvectors = mongoose.models.worldvectors || mongoose.model("worldvectors", worldvectorsSchema);

module.exports = Worldvectors;

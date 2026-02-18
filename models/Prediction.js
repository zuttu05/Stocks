const mongoose = require("mongoose");

const predictionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  symbol: String,
  trend: String,
  signal: String,
  confidence: Number,
  atr: Number,
  priceLow: Number,
  priceHigh: Number,
  date: Date
});

module.exports = mongoose.model("Prediction", predictionSchema);


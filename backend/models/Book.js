const mongoose = require("mongoose");

module.exports = mongoose.model("Book", new mongoose.Schema({
  name: String,
  author: String,
  available: { type: Boolean, default: true }
}));
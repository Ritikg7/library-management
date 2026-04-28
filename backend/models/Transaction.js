const mongoose = require("mongoose");

module.exports = mongoose.model("Transaction", new mongoose.Schema({
  bookId: { type: mongoose.Schema.Types.ObjectId, ref: "Book" },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  issueDate: Date,
  returnDate: Date,
  actualReturnDate: Date,
  fine: Number,
  returned: { type: Boolean, default: false }
}));
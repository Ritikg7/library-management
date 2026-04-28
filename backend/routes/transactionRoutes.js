const router = require("express").Router();
const Transaction = require("../models/Transaction");
const Book = require("../models/Book");

// Issue
router.post("/issue", async (req, res) => {
  const issueDate = new Date();
  const returnDate = new Date();
  returnDate.setDate(issueDate.getDate() + 15);

  const txn = await Transaction.create({
    ...req.body,
    issueDate,
    returnDate
  });

  await Book.findByIdAndUpdate(req.body.bookId, { available: false });
  res.json(txn);
});

// Return
router.post("/return", async (req, res) => {
  const txn = await Transaction.findById(req.body.id);

  const today = new Date();
  let fine = 0;

  if (today > txn.returnDate) {
    const days = Math.ceil((today - txn.returnDate)/(1000*60*60*24));
    fine = days * 10;
  }

  txn.returned = true;
  txn.actualReturnDate = today;
  txn.fine = fine;

  await txn.save();
  await Book.findByIdAndUpdate(txn.bookId, { available: true });

  res.json({ fine });
});

module.exports = router;
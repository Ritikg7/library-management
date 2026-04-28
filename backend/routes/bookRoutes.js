const router = require("express").Router();
const Book = require("../models/Book");

router.post("/", async (req, res) => {
  const book = await Book.create(req.body);
  res.json(book);
});

router.get("/", async (req, res) => {
  res.json(await Book.find());
});

module.exports = router;
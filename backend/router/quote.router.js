const express = require("express");
const router = express.Router();
const Quote = require("../model/Quote");

router.post("/create", async (req, res) => {
  try {
    const quote = await Quote.create(req.body);
    res.status(201).json(quote);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.get("/", async (req, res) => {
  const quotes = await Quote.find();
  res.json(quotes);
});

module.exports = router;

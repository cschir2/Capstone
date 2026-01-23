const Inquiry = require("../model/Inquiry");
const router = require("express").Router();

router.post("/", async (req, res) => {
  const inquiry = await Inquiry.create(req.body);
  res.status(201).json(inquiry);
});

router.get("/", async (req, res) => {
  const inquiries = await Inquiry.find();
  res.json(inquiries);
});

module.exports = router;

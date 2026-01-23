const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  userEmail: String,
  quoteId: mongoose.Schema.Types.ObjectId,
  orderDate: Date,
  status: { type: String, default: "CONFIRMED" }
});

module.exports = mongoose.model("Order", orderSchema);

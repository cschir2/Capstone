const mongoose = require("mongoose");

const quoteSchema = new mongoose.Schema({
  userEmail: { type: String, required: true },
  movingFromDate: { type: Date, required: true },
movingToDate: {
type: Date,
required: true,
validate: {
  validator: function (value) {
    return value > this.movingFromDate;
  },
  message: "Moving To Date must be after Moving From Date"
}
},

status: {
  type: String,
  enum: ["PENDING", "APPROVED", "REJECTED"],
  default: "PENDING"
}

});

module.exports = mongoose.model("Quote", quoteSchema);

// Define expense schema with amount, category, and date
const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema({
  amount: {
    type: Number,
    required: true,
  },
  category: String,
  date: Date,
});

module.exports = mongoose.model("Expense", expenseSchema);

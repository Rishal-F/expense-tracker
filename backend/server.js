// Main server setup with express and routes
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

console.log("ENV CHECK:", process.env.MONGO_URI);

const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/expenses", require("./routes/expenses"));

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = 5200;

app.use(express.json());



mongoose
  .connect("mongodb://localhost:27017/Pokemon")
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.log("Connection Error:", err);
  });

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const itemsRouter = require("./routes/items.js");

const app = express();
app.use(express.json());

app.use("/api/items", itemsRouter);

const PORT = process.env.PORT || 3000;
mongoose.connect(process.env.MONGODB_URL)
  .then(() => {
    console.log("✅ MongoDB terhubung");
    app.listen(PORT, () => console.log(`🚀 Server:http://localhost:${PORT}`));
  })
  .catch(err => {
    console.error("❌ Gagal koneksi MongoDB:", err.message);
    process.exit(1);
});
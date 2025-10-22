require("dotenv").config();
const express = require("express");
const app = express();
const cors = require("cors");
const PORT = process.env.PORT || 3000;

// Middleware untuk parsing JSON
app.use(express.json());
app.use(cors());

// Root route
app.get("/", (req, res) => {
  res.send("🌐 SIREGA API is running!");
});

// Import route status
const statusRouter = require("./routes/status");
app.use("/api/status", statusRouter);

// Import route reset
const resetRoute = require("./routes/reset");
app.use("/api/reset", resetRoute);

// Import route warga
const wargaRoute = require("./routes/warga");
app.use("/api/warga", wargaRoute);

// Import route kas
const kasRoute = require("./routes/kas"); 
app.use("/api/kas", kasRoute);

// Import route laporan
const laporanRoute = require("./routes/laporan");
app.use("/api/laporan", laporanRoute);

// Import route ronda
const rondaRoute = require("./routes/ronda");
app.use("/api/ronda", rondaRoute);

// Import route listrik
const listrikRoute = require("./routes/listrik");
app.use("/api/listrik", listrikRoute);

// Import route air
const airRoute = require("./routes/air");
app.use("/api/air", airRoute);

// Import route saran
const saranRoute = require("./routes/saran");
app.use("/api/saran", saranRoute);

// ✅ Tambahkan dua route baru di sini
const gempaRoute = require("./routes/gempa");
const cuacaRoute = require("./routes/cuaca");

app.use("/api/gempa", gempaRoute);
app.use("/api/cuaca", cuacaRoute);

// Jalankan server
app.listen(3000, "0.0.0.0", () => {
  console.log("✅ Server running on http://0.0.0.0:3000");
});

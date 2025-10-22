const express = require("express");
const fs = require("fs");
const path = require("path");
const router = express.Router();

const saranPath = path.join(__dirname, "..", "data", "saran_log.json");

// Pastikan file ada
if (!fs.existsSync(saranPath)) {
  fs.writeFileSync(saranPath, "[]");
}

// GET semua saran
router.get("/", (req, res) => {
  try {
    const data = fs.readFileSync(saranPath, "utf8");
    const sarans = JSON.parse(data || "[]");
    res.json(sarans);
  } catch (err) {
    console.error("❌ Gagal membaca saran:", err.message);
    res.status(500).json({ error: "Gagal membaca data saran." });
  }
});

// POST kirim saran baru
router.post("/", (req, res) => {
  const { from, saran, waktu } = req.body;

  if (!from || !saran) {
    return res.status(400).json({ error: "Data saran tidak lengkap." });
  }

  const list = JSON.parse(fs.readFileSync(saranPath, "utf8") || "[]");
  list.push({ from, saran, waktu: waktu || new Date().toISOString() });
  fs.writeFileSync(saranPath, JSON.stringify(list, null, 2));

  res.json({ message: "✅ Saran berhasil dikirim." });
});

module.exports = router;

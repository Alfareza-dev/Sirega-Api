const express = require("express");
const fs = require("fs");
const path = require("path");
const router = express.Router();

const rondaPath = path.join(__dirname, "..", "data", "ronda.json");

// Buat file default jika belum ada
if (!fs.existsSync(rondaPath)) {
  const defaultJadwal = {
    senin: "",
    selasa: "",
    rabu: "",
    kamis: "",
    jumat: "",
    sabtu: "",
    minggu: "",
  };
  fs.writeFileSync(rondaPath, JSON.stringify(defaultJadwal, null, 2));
}

// GET /api/ronda
router.get("/", (req, res) => {
  try {
    const data = fs.readFileSync(rondaPath, "utf8");
    const ronda = JSON.parse(data);
    res.json(ronda);
  } catch (err) {
    console.error("❌ Gagal membaca jadwal ronda:", err.message);
    res.status(500).json({ error: "Gagal membaca data ronda." });
  }
});

// POST /api/ronda
router.post("/", (req, res) => {
  const { hari, petugas } = req.body;

  if (!hari || !petugas) {
    return res
      .status(400)
      .json({ error: "Format salah. Butuh hari dan petugas." });
  }

  try {
    const data = JSON.parse(fs.readFileSync(rondaPath, "utf8"));
    data[hari.toLowerCase()] = petugas;

    fs.writeFileSync(rondaPath, JSON.stringify(data, null, 2));
    res.json({ message: "✅ Jadwal ronda berhasil diperbarui." });
  } catch (err) {
    console.error("❌ Gagal menyimpan jadwal:", err.message);
    res.status(500).json({ error: "Gagal menyimpan data ronda." });
  }
});

module.exports = router;

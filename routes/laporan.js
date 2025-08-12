const express = require("express");
const fs = require("fs");
const path = require("path");
const router = express.Router();

const laporanPath = path.join(__dirname, "..", "data", "laporan.json");

// Pastikan file laporan.json ada
if (!fs.existsSync(laporanPath)) {
  fs.writeFileSync(laporanPath, "[]");
}

// GET /api/laporan → ambil semua laporan
router.get("/", (req, res) => {
  try {
    const data = fs.readFileSync(laporanPath, "utf8");
    const laporan = JSON.parse(data || "[]");
    res.json(laporan);
  } catch (err) {
    console.error("❌ Gagal membaca laporan:", err.message);
    res.status(500).json({ error: "Gagal membaca data laporan." });
  }
});

// POST /api/laporan → tambahkan laporan baru
router.post("/", (req, res) => {
  const { nama, nomor, isi } = req.body;

  if (!nama || !nomor || !isi) {
    return res.status(400).json({ error: "Data laporan tidak lengkap." });
  }

  const laporanBaru = {
    nama,
    nomor,
    isi,
    waktu: new Date().toISOString(),
  };

  const laporanList = JSON.parse(fs.readFileSync(laporanPath, "utf8") || "[]");
  laporanList.push(laporanBaru);

  fs.writeFileSync(laporanPath, JSON.stringify(laporanList, null, 2));

  res.json({ message: "✅ Laporan berhasil dikirim." });
});

module.exports = router;

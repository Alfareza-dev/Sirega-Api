const express = require("express");
const fs = require("fs");
const path = require("path");
const router = express.Router();

const basePath = path.join(__dirname, "..", "data");

// DELETE /api/reset → Hapus semua data (kecuali admin)
router.delete("/", (req, res) => {
  try {
    const fileMap = {
      warga: path.join(basePath, "warga.json"),
      kas: path.join(basePath, "kas.json"),
      kasCSV: path.join(basePath, "kas.csv"),
      saran: path.join(basePath, "saran_log.json"),
      laporan: path.join(basePath, "laporan.json"),
      ronda: path.join(basePath, "ronda.json"),
    };

    // Reset semua file
    fs.writeFileSync(fileMap.warga, JSON.stringify([]));
    fs.writeFileSync(fileMap.kas, JSON.stringify([]));
    fs.writeFileSync(fileMap.kasCSV, "");
    fs.writeFileSync(fileMap.saran, "[]");
    fs.writeFileSync(fileMap.laporan, "[]");
    fs.writeFileSync(fileMap.ronda, JSON.stringify({}, null, 2));

    // Admin tidak dihapus karena itu file di bot, bukan di API
    res.json({ message: "✅ Semua data berhasil direset ." });
  } catch (err) {
    console.error("❌ Gagal reset database:", err);
    res.status(500).json({ error: "Gagal reset database." });
  }
});

module.exports = router;

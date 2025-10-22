const express = require("express");
const router = express.Router();
const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "../data/warga.json");

// GET semua warga
router.get("/", (req, res) => {
  try {
    const data = fs.readFileSync(filePath, "utf8");
    const warga = JSON.parse(data);
    res.json(warga);
  } catch (err) {
    res.status(500).json({ error: "Gagal membaca data warga." });
  }
});

// POST warga baru
router.post("/", (req, res) => {
  const { nomor, nama } = req.body;

  if (!nomor || !nama) {
    return res.status(400).json({ error: "Nomor dan nama wajib diisi." });
  }

  try {
    const data = fs.readFileSync(filePath, "utf8");
    const warga = JSON.parse(data);

    const sudahAda = warga.some((w) => w.nomor === nomor);
    if (sudahAda) {
      return res.status(409).json({ error: "Nomor sudah terdaftar." });
    }

    warga.push({ nomor, nama });
    fs.writeFileSync(filePath, JSON.stringify(warga, null, 2));

    res.status(201).json({ message: "✅ Warga berhasil ditambahkan." });
  } catch (err) {
    console.error("❌ Error saat menyimpan warga:", err.message);
    res.status(500).json({ error: "Gagal menyimpan data warga." });
  }
});

module.exports = router;

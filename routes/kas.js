const express = require("express");
const fs = require("fs");
const path = require("path");
const router = express.Router();

const kasPath = path.join(__dirname, "..", "data", "kas.json");
const wargaPath = path.join(__dirname, "..", "data", "warga.json");

// Buat file kas.json jika belum ada
if (!fs.existsSync(kasPath)) {
  fs.writeFileSync(kasPath, "[]");
}

// GET seluruh data kas
router.get("/", (req, res) => {
  try {
    const data = fs.readFileSync(kasPath, "utf8");
    res.json(JSON.parse(data));
  } catch (err) {
    res.status(500).json({ error: "Gagal membaca data kas." });
  }
});

// POST /api/kas → Tambahkan atau update data kas warga
router.post("/", (req, res) => {
  const { nomor, bulan, status } = req.body;

  if (!nomor || !bulan || !status) {
    return res.status(400).json({ error: "Data tidak lengkap." });
  }

  const kasList = JSON.parse(fs.readFileSync(kasPath, "utf8"));
  const wargaList = JSON.parse(fs.readFileSync(wargaPath, "utf8"));

  const warga = wargaList.find((w) => w.nomor === nomor);
  if (!warga) {
    return res.status(404).json({ error: "Warga tidak ditemukan." });
  }

  let dataKas = kasList.find((k) => k.nomor === nomor);
  if (!dataKas) {
    dataKas = { nomor, nama: warga.nama, kas: {} };
    kasList.push(dataKas);
  }

  dataKas.kas[bulan] = status.toLowerCase();

  fs.writeFileSync(kasPath, JSON.stringify(kasList, null, 2));
  res.json({ message: "✅ Kas berhasil diupdate.", data: dataKas });
});

// GET /api/kas/:nomor → Ambil data kas spesifik warga
router.get("/:nomor", (req, res) => {
  const { nomor } = req.params;
  try {
    const kasList = JSON.parse(fs.readFileSync(kasPath, "utf8"));
    const dataKas = kasList.find((k) => k.nomor === nomor);

    if (!dataKas) {
      return res.status(404).json({ error: "Data kas tidak ditemukan." });
    }

    res.json(dataKas);
  } catch (err) {
    res.status(500).json({ error: "Gagal membaca data kas." });
  }
});

module.exports = router;

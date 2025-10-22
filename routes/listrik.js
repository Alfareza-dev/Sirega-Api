const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();

router.get("/", (req, res) => {
  const filePath = path.join(__dirname, "../data/listrik.json");

  try {
    const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));
    res.json(data);
  } catch (err) {
    console.error("❌ Gagal baca listrik.json:", err.message);
    res.status(500).json({ error: "Gagal mengambil data listrik" });
  }
});

module.exports = router;

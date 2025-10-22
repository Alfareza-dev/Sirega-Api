const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();

router.get("/", (req, res) => {
  const filePath = path.join(__dirname, "../data/air.json");

  try {
    const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));
    res.json(data);
  } catch (err) {
    console.error("❌ Gagal baca air.json:", err.message);
    res.status(500).json({ error: "Gagal mengambil data air" });
  }
});

module.exports = router;

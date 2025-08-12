const express = require("express");
const router = express.Router();
const os = require("os-utils");
const fs = require("fs");
const path = require("path");

router.get("/", async (req, res) => {
  const uptimeSeconds = os.sysUptime();
  const hours = Math.floor(uptimeSeconds / 3600);
  const minutes = Math.floor((uptimeSeconds % 3600) / 60);

  os.cpuUsage((cpuPercent) => {
    const usedMem = ((os.totalmem() - os.freemem()) / 1024).toFixed(1); // in MB
    const totalMem = (os.totalmem() / 1024).toFixed(1); // in MB

    try {
      const warga = JSON.parse(
        fs.readFileSync(path.join(__dirname, "../data/warga.json"))
      );

      const saranLog = fs.readFileSync(
        path.join(__dirname, "../data/saran_log.json"),
        "utf8"
      );

      const kas = JSON.parse(
        fs.readFileSync(path.join(__dirname, "../data/kas.json"), "utf8")
      );

      // admin sementara di-set statis
      const adminCount = 1;

      res.json({
        uptime: `${hours} jam ${minutes} menit`,
        cpu: (cpuPercent * 100).toFixed(1),
        ram: `${usedMem} MB / ${totalMem} MB`,
        admin: adminCount,
        warga: warga.length,
        saran: (saranLog.match(/"saran":/g) || []).length,
      });
    } catch (err) {
      console.error("❌ Gagal membaca data status:", err.message);
      res.status(500).json({ error: "Gagal membaca data status." });
    }
  });
});

module.exports = router;

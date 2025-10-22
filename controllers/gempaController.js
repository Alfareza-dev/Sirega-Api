const axios = require("axios");
const xml2js = require("xml2js");

async function getGempa(req, res) {
  try {
    const response = await axios.get("https://data.bmkg.go.id/DataMKG/TEWS/autogempa.xml");

    const result = await xml2js.parseStringPromise(response.data, { explicitArray: false });
    const gempa = result.Infogempa.gempa;

    res.json({
      success: true,
      data: {
        lokasi: gempa.Wilayah,
        waktu: `${gempa.Jam}, ${gempa.Tanggal}`,
        magnitudo: gempa.Magnitude,
        kedalaman: gempa.Kedalaman,
        koordinat: gempa.Coordinates,
        potensi: gempa.Potensi,
      },
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: "Gagal mengambil data gempa dari BMKG",
    });
  }
}

module.exports = { getGempa };

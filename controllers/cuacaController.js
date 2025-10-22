const axios = require("axios");

async function getCuaca(req, res) {
  const kota = req.params.kota;
  const API_KEY = process.env.OPENWEATHER_KEY; // simpan di .env

  try {
    const response = await axios.get("https://api.openweathermap.org/data/2.5/weather", {
      params: {
        q: kota,
        appid: API_KEY,
        lang: "id",
        units: "metric",
      },
    });

    const data = response.data;

    res.json({
      success: true,
      data: {
        nama: data.name,
        cuaca: data.weather[0].description,
        suhu: data.main.temp,
        kelembapan: data.main.humidity,
        angin: data.wind.speed,
      },
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: "Gagal mengambil data cuaca. Pastikan nama kota benar.",
    });
  }
}

module.exports = { getCuaca };

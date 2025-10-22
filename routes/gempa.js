const express = require("express");
const { getGempa } = require("../controllers/gempaController");
const router = express.Router();

router.get("/", getGempa);

module.exports = router;

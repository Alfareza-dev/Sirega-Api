const express = require("express");
const { getCuaca } = require("../controllers/cuacaController");
const router = express.Router();

router.get("/:kota", getCuaca);

module.exports = router;

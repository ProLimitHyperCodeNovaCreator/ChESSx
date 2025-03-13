const express = require("express");
const {SaveAsExcel , ViewExcel}= require("../userPower/Order");
const router = express.Router();




router.get('/saveExcel',SaveAsExcel)
router.get('/viewExcel',ViewExcel)

module.exports = router;
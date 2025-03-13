const express = require("express");
const {SaveAsExcel , ViewExcel}= require("../userPower/Order");
const { DownloadPDF } = require("../userPower/DownloadPdf");
const router = express.Router();




router.get('/saveExcel',SaveAsExcel)
router.get('/viewExcel',ViewExcel)
router.get('/getpdf',DownloadPDF)

module.exports = router;
const express = require("express");
const verify = require("../middlewares/authMiddleware");
const roleVerify = require("../middlewares/roleMiddleware");
const {
  blogPanel,
  showAll,
  deleteUser,
  deleteBlog,
  showUsers,
  updateUserRole,
} = require("../controllers/adminControls");
const { SaveAsExcel, ViewExcel } = require("../userPower/Order");
const { DownloadPDF } = require("../userPower/DownloadPdf");
const router = express.Router();

router.post("/writeBlog", verify, roleVerify("admin"), blogPanel);
router.post("/updateUserRole/:id", verify, roleVerify("admin"), updateUserRole);

router.get("/show", verify, roleVerify("admin"), showAll);
router.get("/showUsers", verify, roleVerify("admin"), showUsers);
router.get("/saveExcel", SaveAsExcel);
router.get("/viewExcel", ViewExcel);
router.get("/getpdf", DownloadPDF);

router.delete("/deleteBlog/:id", verify, roleVerify("admin"), deleteBlog);
router.delete("/delete/:id", verify, roleVerify("admin"), deleteUser);

module.exports = router;

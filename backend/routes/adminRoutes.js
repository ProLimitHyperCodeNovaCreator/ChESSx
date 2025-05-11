const express = require("express");
const verify = require("../middlewares/authMiddleware");
const roleVerify = require("../middlewares/roleMiddleware");
const {
  blogPanel,
  showAll,
  banUser,
  unBanUser,
  deleteBlog,
  showUsers,
  updateUserRole,
  createTeam,
  deleteTeam,
  updateTeam,
  toggleLiveState,
} = require("../controllers/adminControls");
const { SaveAsExcel, ViewExcel , SaveAsExcelEvent , ViewExcelEvent } = require("../userPower/Order");
const { DownloadPDF  , DownloadPDFEvent} = require("../userPower/DownloadPdf");
const router = express.Router();

router.post("/writeBlog", verify, roleVerify("admin"), blogPanel);
router.post("/updateUserRole/:id", verify, roleVerify("admin"), updateUserRole);
router.post("/createTeam", verify, roleVerify("admin"), createTeam);
router.post("/updateTeam/:id", verify, roleVerify("admin"), updateTeam);
router.post("/toggleLiveState", verify, roleVerify("admin"), toggleLiveState);
router.post("/banUser/:id", verify, roleVerify("admin"), banUser);
router.post("/unBanUser/:id", verify, roleVerify("admin"), unBanUser);

router.get("/show", verify, roleVerify("admin"), showAll);
router.get("/showUsers", verify, roleVerify("admin"), showUsers);
router.get("/saveExcel",verify, roleVerify("admin"), SaveAsExcel);
router.get("/viewExcel",verify, roleVerify("admin"), ViewExcel);
router.get("/getpdf",verify, roleVerify("admin"), DownloadPDF);

// Not Working due to access denied

router.get("/event/saveExcel",verify, roleVerify("admin"), SaveAsExcelEvent);
router.get("/event/viewExcel",verify, roleVerify("admin"), ViewExcelEvent);
router.get("/event/getpdf",verify, roleVerify("admin"), DownloadPDFEvent);



router.delete("/deleteBlog/:id", verify, roleVerify("admin"), deleteBlog);
router.delete("/deleteTeam/:id", verify, roleVerify("admin"), deleteTeam);

module.exports = router;

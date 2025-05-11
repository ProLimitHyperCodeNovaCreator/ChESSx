const express = require("express");
const router = express.Router();
const fs = require("fs");
const path = require("path");
const dotenv = require("dotenv");
const ExcelJS = require("exceljs"); 

const { validateModel, userConcern } = require("../models/userConcern");
const { validateUserOrder, UserOrder } = require("../models/userOrder");
const { validateEvent_Register , Event_Register } = require("../models/eventModel");
const requireAuth = require("../middlewares/isAuth");
const verify = require("../middlewares/authMiddleware");
const roleVerify = require("../middlewares/roleMiddleware");
const {
  userPanel,
  showBlogs,
  writeComment,
  showComments,
  commentDelete,
  likeBlog,
  showTeam,
  getLiveSatus,
} = require("../controllers/userControls");
dotenv.config();

router.post("/writeComment/:id", verify, roleVerify("user", "admin"), writeComment);
router.post("/likeBlog/:blogId", verify, roleVerify("user", "admin"), likeBlog);

router.get("/user", verify, roleVerify("user", "admin"), userPanel);
router.get("/showBlogs", verify, roleVerify("user", "admin"), showBlogs);
router.get("/showComments", verify, roleVerify("user", "admin"), showComments);
router.get("/showteam", verify, roleVerify("admin", "user"), showTeam);
router.get("/getLiveStatus", verify, roleVerify("admin", "user"), getLiveSatus);

router.delete("/deleteComment/:commentId/:blogId", verify, roleVerify("admin", "user"), commentDelete);

const FILE_PATH = path.join(__dirname, "../orders.xlsx");
const EVENT_FILE_PATH = "./eventRegistrations.xlsx";

// --------- LATER DESTRUCTURE THIS CODE -----------

// message route
router.post("/message", verify, roleVerify("user", "admin"), async (req, res) => {
  try {
    const validationResult = validateModel(req.body);

    if (!validationResult) {
      return res.status(500).json({ message: "Validation function error" });
    }

    const { error } = validationResult; // ✅ Properly destructuring `error`

    if (error) {
      return res.status(400).json({
        message: error.details.map((err) => err.message).join(", "),
      });
    }

    let user = new userConcern(req.body);
    user = await user.save();

    res.status(201).json({
      message: "Message sent successfully",
      data: user,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
    // console.error(error);
  }
});
// Order route
router.post("/order", verify, roleVerify("user", "admin"), async (req, res) => {
  try {
    const validateOrder = validateUserOrder(req.body);
    if (!validateOrder) {
      return res.status(500).json({ message: "Validation function error" });
    }

    const { error } = validateOrder;
    if (error) {
      return res.status(400).json({
        message: error.details.map((err) => err.message).join(", "),
      });
    }

    const order = new UserOrder(req.body);
    await order.save();

    const orders = await UserOrder.find();
    if (!orders.length) {
      return res.status(404).send("No orders found");
    }

    // Create a new workbook
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Orders");

    // Define header
    worksheet.columns = [
      { header: "Customer Name", key: "name", width: 20 },
      { header: "Roll no", key: "roll", width: 15 },
      { header: "Size", key: "size", width: 10 },
      { header: "Quantity", key: "quantity", width: 10 },
      { header: "Colour", key: "color", width: 15 },
      { header: "Date", key: "date", width: 15 },
    ];

    // Add data rows
    orders.forEach((order) => {
      worksheet.addRow({
        name: order.name,
        roll: order.roll,
        size: order.size,
        quantity: order.quantity,
        color: order.color,
        date: order.createdAt.toISOString().split("T")[0],
      });
    });

    // Write file
    await workbook.xlsx.writeFile(FILE_PATH);

    res.status(201).json({
      message: "Order Placed successfully",
      data: order,
    });
  } catch (error) {
    console.error("Error saving order:", error);
    res.status(500).json({ error: error.message });
  }
});
// event registration 
router.post("/event", verify, roleVerify("user", "admin"), async (req, res) => {
  try {
    // Validate request data
    const { error } = validateEvent_Register(req.body);
    if (error) {
      return res.status(400).json({
        message: error.details.map((err) => err.message).join(", "),
      });
    }

    // Save the registration data
    const event = new Event_Register(req.body);
    await event.save();

    // Retrieve all event registrations from the database
    const events = await Event_Register.find();
    if (!events.length) {
      return res.status(404).send("No events found");
    }

    // Create a new Excel workbook and worksheet
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Event Registrations");

    // Define header
    worksheet.columns = [
      { header: "Name", key: "name", width: 20 },
      { header: "Roll Number", key: "roll", width: 15 },
      { header: "Events", key: "events", width: 30 },
      { header: "Registration Date", key: "date", width: 20 },
    ];

    // Add data rows
    events.forEach((event) => {
      worksheet.addRow({
        name: event.name,
        roll: event.roll,
        events: event.events.join(", "), // Join multiple events as a comma-separated string
        date: event.createdAt.toISOString().split("T")[0],
      });
    });

    // Save the Excel file
    await workbook.xlsx.writeFile(EVENT_FILE_PATH);

    res.status(201).json({
      message: "Event registration successful",
      data: event,
    });
  } catch (error) {
    console.error("Error saving event:", error);
    res.status(500).json({ error: error.message });
  }
});

// just for testing
router.get("/profile", requireAuth, (req, res) => {
  res.send(`Welcome ${req.user.name}`);
});

module.exports = router;

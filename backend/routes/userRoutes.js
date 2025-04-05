const express = require("express");
const router = express.Router();
const fs = require("fs");
const path = require("path");
const XLSX = require("xlsx");
const { validateModel, userConcern } = require("../models/userConcern");
const dotenv = require("dotenv");
const { validateUserOrder, UserOrder } = require("../models/userOrder");
const verify = require("../middlewares/authMiddleware");
const roleVerify = require("../middlewares/roleMiddleware");
const { userPanel, showBlogs, writeComment, showComments, commentDelete, likeBlog } = require('../controllers/userControls');
dotenv.config();


router.post("/writeComment/:id",verify, roleVerify("user","admin"),writeComment);
router.post("/likeBlog/:blogId",verify, roleVerify("user","admin"),likeBlog);

router.get("/user",verify, roleVerify("user","admin"),userPanel);
router.get("/showBlogs", verify, roleVerify("user", "admin"), showBlogs);
router.get("/showComments/:id", verify, roleVerify("user", "admin"), showComments);

router.delete("/deleteComment/:commentId/:blogId",verify, roleVerify("admin","user"),commentDelete);



const FILE_PATH = path.join(__dirname, "../orders.xlsx");
router.post("/message", async (req, res) => {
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

router.post("/order", async (req, res) => { // later add auth required for this route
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
    
            // Convert MongoDB data to a JSON array
            const ordersData = orders.map((order) => ({
                // "Order ID": order._id.toString(),
                "Customer Name": order.name,
                "Roll no": order.roll,
                Size: order.size,
                Quantity: order.quantity,
                Colour: order.color,
                Date: order.createdAt.toISOString().split("T")[0], // Format date
            }));
    
            // Create a new workbook and worksheet
            const workbook = XLSX.utils.book_new();
            const worksheet = XLSX.utils.json_to_sheet(ordersData);
    
            // Append worksheet to workbook
            XLSX.utils.book_append_sheet(workbook, worksheet, "Orders");
    
            // Save Excel file to your predefined location
            XLSX.writeFile(workbook, FILE_PATH);

    res.status(201).json({
      message: "Order Placed successfully",
      data: order,
    });
  } catch (error) {
    console.error("Error saving order:", error);
    res.status(500).json({ error: error.message });
  }
});



module.exports = router;

const express = require("express");
const router = express.Router();

const { validateModel, userConcern } = require("../models/userConcern");
const dotenv = require("dotenv");
const saveToExcel = require("../userPower/Order");
const { validateUserOrder, UserOrder } = require("../models/userOrder");
dotenv.config();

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

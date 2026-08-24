const express = require("express");

const Leave = require("../models/Leave");

const router = express.Router();


// ===============================
// GET ALL LEAVES
// ===============================

router.get("/", async (req, res) => {

  try {

    const leaves = await Leave
      .find()
      .sort({ createdAt: -1 });

    res.status(200).json(leaves);

  } catch (error) {

    res.status(500).json({
      message: "Failed to fetch leaves",
      error: error.message
    });

  }

});


// ===============================
// GET SINGLE LEAVE
// ===============================

router.get("/:id", async (req, res) => {

  try {

    const leave = await Leave.findOne({
      id: req.params.id
    });

    if (!leave) {

      return res.status(404).json({
        message: "Leave not found"
      });

    }

    res.status(200).json(leave);

  } catch (error) {

    res.status(500).json({
      message: "Failed to fetch leave",
      error: error.message
    });

  }

});


// ===============================
// APPLY LEAVE
// ===============================

router.post("/", async (req, res) => {

  try {

    const lastLeave = await Leave
      .findOne()
      .sort({ createdAt: -1 });

    let nextNumber = 1;

    if (lastLeave && lastLeave.id) {

      const number = parseInt(
        lastLeave.id.replace("LEV", "")
      );

      if (!isNaN(number)) {
        nextNumber = number + 1;
      }

    }

    const leave = new Leave({

      id: `LEV${String(nextNumber).padStart(3, "0")}`,

      employee: req.body.employee,

      leaveType: req.body.leaveType,

      fromDate: req.body.fromDate,

      toDate: req.body.toDate,

      reason: req.body.reason,

      status: "Pending"

    });

    const savedLeave =
      await leave.save();

    res.status(201).json(savedLeave);

  } catch (error) {

    res.status(400).json({
      message: "Failed to apply leave",
      error: error.message
    });

  }

});


// ===============================
// UPDATE LEAVE STATUS
// ===============================

router.put("/:id", async (req, res) => {

  try {

    const leave =
      await Leave.findOneAndUpdate(

        {
          id: req.params.id
        },

        {
          status: req.body.status
        },

        {
          new: true,
          runValidators: true
        }

      );

    if (!leave) {

      return res.status(404).json({
        message: "Leave not found"
      });

    }

    res.status(200).json(leave);

  } catch (error) {

    res.status(400).json({
      message: "Failed to update leave",
      error: error.message
    });

  }

});


// ===============================
// DELETE LEAVE
// ===============================

router.delete("/:id", async (req, res) => {

  try {

    const leave =
      await Leave.findOneAndDelete({
        id: req.params.id
      });

    if (!leave) {

      return res.status(404).json({
        message: "Leave not found"
      });

    }

    res.status(200).json({
      message: "Leave deleted successfully"
    });

  } catch (error) {

    res.status(500).json({
      message: "Failed to delete leave",
      error: error.message
    });

  }

});


module.exports = router;
const express = require("express");

const Payroll = require("../models/Payroll");

const router = express.Router();


// ===============================
// GET ALL PAYROLLS
// ===============================

router.get("/", async (req, res) => {

  try {

    const payrolls = await Payroll
      .find()
      .sort({ createdAt: -1 });

    res.status(200).json(payrolls);

  } catch (error) {

    res.status(500).json({
      message: "Failed to fetch payrolls",
      error: error.message
    });

  }

});


// ===============================
// GET SINGLE PAYROLL
// ===============================

router.get("/:id", async (req, res) => {

  try {

    const payroll = await Payroll.findOne({
      id: req.params.id
    });

    if (!payroll) {

      return res.status(404).json({
        message: "Payroll not found"
      });

    }

    res.status(200).json(payroll);

  } catch (error) {

    res.status(500).json({
      message: "Failed to fetch payroll",
      error: error.message
    });

  }

});


// ===============================
// ADD PAYROLL
// ===============================

router.post("/", async (req, res) => {

  try {

    const lastPayroll = await Payroll
      .findOne()
      .sort({ createdAt: -1 });

    let nextNumber = 1;

    if (lastPayroll && lastPayroll.id) {

      const number = parseInt(
        lastPayroll.id.replace("PAY", "")
      );

      if (!isNaN(number)) {
        nextNumber = number + 1;
      }

    }

    const basic =
      Number(req.body.basicSalary) || 0;

    const allowance =
      Number(req.body.allowance) || 0;

    const deduction =
      Number(req.body.deduction) || 0;

    const netSalary =
      basic + allowance - deduction;


    const payroll = new Payroll({

      id:
        `PAY${String(nextNumber).padStart(3, "0")}`,

      employee:
        req.body.employee,

      month:
        req.body.month,

      basicSalary:
        basic,

      allowance:
        allowance,

      deduction:
        deduction,

      netSalary:
        netSalary,

      status:
        req.body.status || "Pending"

    });


    const savedPayroll =
      await payroll.save();


    res.status(201).json(
      savedPayroll
    );


  } catch (error) {

    res.status(400).json({

      message:
        "Failed to add payroll",

      error:
        error.message

    });

  }

});


// ===============================
// UPDATE PAYROLL STATUS
// ===============================

router.put("/:id", async (req, res) => {

  try {

    const payroll =
      await Payroll.findOneAndUpdate(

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


    if (!payroll) {

      return res.status(404).json({

        message:
          "Payroll not found"

      });

    }


    res.status(200).json(
      payroll
    );


  } catch (error) {

    res.status(400).json({

      message:
        "Failed to update payroll",

      error:
        error.message

    });

  }

});


// ===============================
// DELETE PAYROLL
// ===============================

router.delete("/:id", async (req, res) => {

  try {

    const payroll =
      await Payroll.findOneAndDelete({

        id: req.params.id

      });


    if (!payroll) {

      return res.status(404).json({

        message:
          "Payroll not found"

      });

    }


    res.status(200).json({

      message:
        "Payroll deleted successfully"

    });


  } catch (error) {

    res.status(500).json({

      message:
        "Failed to delete payroll",

      error:
        error.message

    });

  }

});


module.exports = router;
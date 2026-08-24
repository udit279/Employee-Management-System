const express = require("express");

const Employee = require("../models/Employee");

const router = express.Router();


// ===============================
// GET ALL EMPLOYEES
// ===============================

router.get("/", async (req, res) => {

  try {

    const employees = await Employee.find()
      .sort({ createdAt: -1 });

    res.status(200).json(employees);

  } catch (error) {

    res.status(500).json({
      message: "Failed to fetch employees",
      error: error.message
    });

  }

});


// ===============================
// GET SINGLE EMPLOYEE
// ===============================

router.get("/:id", async (req, res) => {

  try {

    const employee = await Employee.findOne({
      id: req.params.id
    });

    if (!employee) {

      return res.status(404).json({
        message: "Employee not found"
      });

    }

    res.status(200).json(employee);

  } catch (error) {

    res.status(500).json({
      message: "Failed to fetch employee",
      error: error.message
    });

  }

});


// ===============================
// ADD EMPLOYEE
// ===============================

router.post("/", async (req, res) => {

  try {

    const lastEmployee = await Employee
      .findOne()
      .sort({ createdAt: -1 });


    let nextNumber = 1;


    if (lastEmployee && lastEmployee.id) {

      const number = parseInt(
        lastEmployee.id.replace("EMP", "")
      );

      if (!isNaN(number)) {
        nextNumber = number + 1;
      }

    }


    const employee = new Employee({

      id: `EMP${String(nextNumber).padStart(3, "0")}`,

      name: req.body.name,

      email: req.body.email,

      phone: req.body.phone,

      department: req.body.department,

      designation: req.body.designation,

      salary: Number(req.body.salary),

      status: req.body.status || "Active"

    });


    const savedEmployee =
      await employee.save();


    res.status(201).json(savedEmployee);


  } catch (error) {

    res.status(400).json({

      message: "Failed to add employee",

      error: error.message

    });

  }

});


// ===============================
// UPDATE EMPLOYEE
// ===============================

router.put("/:id", async (req, res) => {

  try {

    const employee =
      await Employee.findOneAndUpdate(

        {
          id: req.params.id
        },

        {
          name: req.body.name,

          email: req.body.email,

          phone: req.body.phone,

          department: req.body.department,

          designation: req.body.designation,

          salary: Number(req.body.salary),

          status: req.body.status

        },

        {
          new: true,

          runValidators: true
        }

      );


    if (!employee) {

      return res.status(404).json({

        message: "Employee not found"

      });

    }


    res.status(200).json(employee);


  } catch (error) {

    res.status(400).json({

      message: "Failed to update employee",

      error: error.message

    });

  }

});


// ===============================
// DELETE EMPLOYEE
// ===============================

router.delete("/:id", async (req, res) => {

  try {

    const employee =
      await Employee.findOneAndDelete({

        id: req.params.id

      });


    if (!employee) {

      return res.status(404).json({

        message: "Employee not found"

      });

    }


    res.status(200).json({

      message: "Employee deleted successfully"

    });


  } catch (error) {

    res.status(500).json({

      message: "Failed to delete employee",

      error: error.message

    });

  }

});


// VERY IMPORTANT
// EXPORT ROUTER

module.exports = router;
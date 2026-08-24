const express = require("express");

const Department = require("../models/Department");

const router = express.Router();


// ===============================
// GET ALL DEPARTMENTS
// ===============================

router.get("/", async (req, res) => {

  try {

    const departments = await Department
      .find()
      .sort({ createdAt: -1 });

    res.status(200).json(departments);

  } catch (error) {

    res.status(500).json({
      message: "Failed to fetch departments",
      error: error.message
    });

  }

});


// ===============================
// GET SINGLE DEPARTMENT
// ===============================

router.get("/:id", async (req, res) => {

  try {

    const department =
      await Department.findOne({
        id: req.params.id
      });

    if (!department) {

      return res.status(404).json({
        message: "Department not found"
      });

    }

    res.status(200).json(department);

  } catch (error) {

    res.status(500).json({
      message: "Failed to fetch department",
      error: error.message
    });

  }

});


// ===============================
// ADD DEPARTMENT
// ===============================

router.post("/", async (req, res) => {

  try {

    const lastDepartment =
      await Department
        .findOne()
        .sort({ createdAt: -1 });


    let nextNumber = 1;


    if (
      lastDepartment &&
      lastDepartment.id
    ) {

      const number =
        parseInt(
          lastDepartment.id.replace(
            "DEP",
            ""
          )
        );

      if (!isNaN(number)) {

        nextNumber =
          number + 1;

      }

    }


    const department =
      new Department({

        id:
          `DEP${String(
            nextNumber
          ).padStart(3, "0")}`,

        name:
          req.body.name,

        manager:
          req.body.manager,

        employees:
          Number(req.body.employees),

        description:
          req.body.description

      });


    const savedDepartment =
      await department.save();


    res.status(201).json(
      savedDepartment
    );


  } catch (error) {

    res.status(400).json({

      message:
        "Failed to add department",

      error:
        error.message

    });

  }

});


// ===============================
// UPDATE DEPARTMENT
// ===============================

router.put("/:id", async (req, res) => {

  try {

    const department =
      await Department.findOneAndUpdate(

        {
          id: req.params.id
        },

        {

          name:
            req.body.name,

          manager:
            req.body.manager,

          employees:
            Number(req.body.employees),

          description:
            req.body.description

        },

        {
          new: true,
          runValidators: true
        }

      );


    if (!department) {

      return res.status(404).json({

        message:
          "Department not found"

      });

    }


    res.status(200).json(
      department
    );


  } catch (error) {

    res.status(400).json({

      message:
        "Failed to update department",

      error:
        error.message

    });

  }

});


// ===============================
// DELETE DEPARTMENT
// ===============================

router.delete("/:id", async (req, res) => {

  try {

    const department =
      await Department.findOneAndDelete({

        id: req.params.id

      });


    if (!department) {

      return res.status(404).json({

        message:
          "Department not found"

      });

    }


    res.status(200).json({

      message:
        "Department deleted successfully"

    });


  } catch (error) {

    res.status(500).json({

      message:
        "Failed to delete department",

      error:
        error.message

    });

  }

});


module.exports = router;
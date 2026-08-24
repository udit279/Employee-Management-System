const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      required: true,
      unique: true
    },

    name: {
      type: String,
      required: true
    },

    email: {
      type: String,
      required: true
    },

    phone: {
      type: String,
      required: true
    },

    department: {
      type: String,
      required: true
    },

    designation: {
      type: String,
      required: true
    },

    salary: {
      type: Number,
      required: true
    },

    status: {
      type: String,
      default: "Active"
    }
  },

  {
    timestamps: true
  }
);


module.exports = mongoose.model(
  "Employee",
  employeeSchema
);
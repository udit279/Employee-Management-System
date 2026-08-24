const mongoose = require("mongoose");

const departmentSchema = new mongoose.Schema(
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

    manager: {
      type: String,
      required: true
    },

    employees: {
      type: Number,
      required: true,
      default: 0
    },

    description: {
      type: String,
      required: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model(
  "Department",
  departmentSchema
);
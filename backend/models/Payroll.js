const mongoose = require("mongoose");

const payrollSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      required: true,
      unique: true
    },

    employee: {
      type: String,
      required: true
    },

    month: {
      type: String,
      required: true
    },

    basicSalary: {
      type: Number,
      required: true
    },

    allowance: {
      type: Number,
      default: 0
    },

    deduction: {
      type: Number,
      default: 0
    },

    netSalary: {
      type: Number,
      required: true
    },

    status: {
      type: String,
      enum: ["Pending", "Paid"],
      default: "Pending"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model(
  "Payroll",
  payrollSchema
);
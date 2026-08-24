const mongoose = require("mongoose");

const leaveSchema = new mongoose.Schema(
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

    leaveType: {
      type: String,
      required: true
    },

    fromDate: {
      type: String,
      required: true
    },

    toDate: {
      type: String,
      required: true
    },

    reason: {
      type: String,
      required: true
    },

    status: {
      type: String,
      enum: ["Pending", "Approved", "Rejected"],
      default: "Pending"
    }
  },

  {
    timestamps: true
  }
);

module.exports = mongoose.model(
  "Leave",
  leaveSchema
);
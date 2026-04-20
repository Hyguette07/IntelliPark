const mongoose = require("mongoose");

const parkingSpaceSchema = new mongoose.Schema(
  {
    space_number: {
      type: Number,
      required: true,
      unique: true
    },
    is_occupied: {
      type: Boolean,
      default: false
    },
    last_updated: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: false
  }
);

module.exports = mongoose.model("ParkingSpace", parkingSpaceSchema);

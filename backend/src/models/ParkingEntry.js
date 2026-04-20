const mongoose = require("mongoose");

const parkingEntrySchema = new mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    license_plate: {
      type: String,
      required: true,
      trim: true,
      uppercase: true
    },
    entry_time: {
      type: Date,
      required: true,
      default: Date.now
    },
    exit_time: {
      type: Date,
      default: null
    },
    total_charged: {
      type: Number,
      default: null
    },
    status: {
      type: String,
      enum: ["parked", "exited"],
      default: "parked"
    },
    parking_space: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ParkingSpace",
      default: null
    }
  },
  {
    timestamps: { createdAt: "created_at", updatedAt: "updated_at" }
  }
);

module.exports = mongoose.model("ParkingEntry", parkingEntrySchema);

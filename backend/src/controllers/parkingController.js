const ParkingEntry = require("../models/ParkingEntry");
const ParkingSpace = require("../models/ParkingSpace");
const asyncHandler = require("../utils/asyncHandler");
const logAction = require("../utils/actionLogger");
const calculateBilling = require("../utils/calculateBilling");

const getVacantSpaces = asyncHandler(async (req, res) => {
  const totalCapacity = parseInt(process.env.PARKING_CAPACITY || "50", 10);
  const occupiedSpaces = await ParkingEntry.countDocuments({ status: "parked" });

  res.json({
    success: true,
    data: {
      totalCapacity,
      occupiedSpaces,
      vacantSpaces: Math.max(totalCapacity - occupiedSpaces, 0)
    }
  });
});

const createParkingEntry = asyncHandler(async (req, res) => {
  const totalCapacity = parseInt(process.env.PARKING_CAPACITY || "50", 10);
  const occupiedSpaces = await ParkingEntry.countDocuments({ status: "parked" });

  if (occupiedSpaces >= totalCapacity) {
    res.status(400);
    throw new Error("Parking lot is full");
  }

  const normalizedPlate = req.body.license_plate.trim().toUpperCase();

  const activePlate = await ParkingEntry.findOne({
    license_plate: normalizedPlate,
    status: "parked"
  });

  if (activePlate) {
    res.status(409);
    throw new Error("This vehicle is already parked");
  }

  const userHasActiveCar = await ParkingEntry.findOne({
    user_id: req.user._id,
    status: "parked"
  });

  if (userHasActiveCar) {
    res.status(409);
    throw new Error("This user already has an active parked car");
  }

  const availableSpace = await ParkingSpace.findOne({ is_occupied: false }).sort({ space_number: 1 });

  const entry = await ParkingEntry.create({
    user_id: req.user._id,
    license_plate: normalizedPlate,
    entry_time: new Date(),
    parking_space: availableSpace ? availableSpace._id : null
  });

  if (availableSpace) {
    availableSpace.is_occupied = true;
    availableSpace.last_updated = new Date();
    await availableSpace.save();
  }

  const updatedOccupied = await ParkingEntry.countDocuments({ status: "parked" });

  logAction("Car entry recorded", {
    entryId: entry._id,
    license_plate: entry.license_plate,
    userId: req.user._id
  });

  res.status(201).json({
    success: true,
    message: "Parking entry recorded successfully",
    data: {
      ticket: await ParkingEntry.findById(entry._id).populate("parking_space", "space_number"),
      vacantSpaces: Math.max(totalCapacity - updatedOccupied, 0)
    }
  });
});

const processParkingExit = asyncHandler(async (req, res) => {
  const entry = await ParkingEntry.findById(req.params.entryId).populate("parking_space", "space_number");

  if (!entry) {
    res.status(404);
    throw new Error("Parking entry not found");
  }

  if (entry.status === "exited") {
    res.status(400);
    throw new Error("This parking entry has already been checked out");
  }

  const exitTime = new Date();
  const ratePerHour = Number(process.env.PARKING_RATE_PER_HOUR || 2);
  const billing = calculateBilling(entry.entry_time, exitTime, ratePerHour);

  entry.exit_time = exitTime;
  entry.total_charged = billing.totalCharged;
  entry.status = "exited";
  await entry.save();

  if (entry.parking_space?._id) {
    await ParkingSpace.findByIdAndUpdate(entry.parking_space._id, {
      is_occupied: false,
      last_updated: new Date()
    });
  }

  const totalCapacity = parseInt(process.env.PARKING_CAPACITY || "50", 10);
  const occupiedSpaces = await ParkingEntry.countDocuments({ status: "parked" });

  logAction("Car exit processed", {
    entryId: entry._id,
    license_plate: entry.license_plate,
    totalCharged: billing.totalCharged
  });

  res.json({
    success: true,
    message: "Parking exit processed successfully",
    data: {
      bill: {
        id: entry._id,
        license_plate: entry.license_plate,
        entry_time: entry.entry_time,
        exit_time: entry.exit_time,
        duration: billing.durationText,
        total_minutes: billing.totalMinutes,
        total_charged: billing.totalCharged,
        parking_space: entry.parking_space?.space_number || null
      },
      vacantSpaces: Math.max(totalCapacity - occupiedSpaces, 0)
    }
  });
});

const getActiveEntries = asyncHandler(async (req, res) => {
  const entries = await ParkingEntry.find({ status: "parked" })
    .populate("user_id", "name email")
    .populate("parking_space", "space_number")
    .sort({ entry_time: -1 });

  res.json({
    success: true,
    data: entries
  });
});

module.exports = {
  getVacantSpaces,
  createParkingEntry,
  processParkingExit,
  getActiveEntries
};

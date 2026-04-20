const ParkingSpace = require("../models/ParkingSpace");
const asyncHandler = require("../utils/asyncHandler");
const { getPagination, buildPaginatedResponse } = require("../utils/apiFeatures");
const logAction = require("../utils/actionLogger");

const getSpaces = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPagination(req.query);
  const [spaces, total] = await Promise.all([
    ParkingSpace.find().sort({ space_number: 1 }).skip(skip).limit(limit),
    ParkingSpace.countDocuments()
  ]);

  res.json({
    success: true,
    ...buildPaginatedResponse({ data: spaces, total, page, limit })
  });
});

const createSpace = asyncHandler(async (req, res) => {
  const space = await ParkingSpace.create({
    space_number: req.body.space_number
  });

  logAction("Parking space created", { spaceId: space._id, createdBy: req.user._id });

  res.status(201).json({
    success: true,
    message: "Parking space created successfully",
    data: space
  });
});

const updateSpace = asyncHandler(async (req, res) => {
  const space = await ParkingSpace.findById(req.params.spaceId);

  if (!space) {
    res.status(404);
    throw new Error("Parking space not found");
  }

  if (typeof req.body.is_occupied === "boolean") {
    space.is_occupied = req.body.is_occupied;
  }
  if (req.body.space_number) {
    space.space_number = req.body.space_number;
  }
  space.last_updated = new Date();

  await space.save();
  logAction("Parking space updated", { spaceId: space._id, updatedBy: req.user._id });

  res.json({
    success: true,
    message: "Parking space updated successfully",
    data: space
  });
});

const deleteSpace = asyncHandler(async (req, res) => {
  const space = await ParkingSpace.findById(req.params.spaceId);

  if (!space) {
    res.status(404);
    throw new Error("Parking space not found");
  }

  await space.deleteOne();
  logAction("Parking space deleted", { spaceId: space._id, deletedBy: req.user._id });

  res.json({
    success: true,
    message: "Parking space deleted successfully"
  });
});

module.exports = {
  getSpaces,
  createSpace,
  updateSpace,
  deleteSpace
};

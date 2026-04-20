const ParkingEntry = require("../models/ParkingEntry");
const asyncHandler = require("../utils/asyncHandler");
const { getPagination, buildPaginatedResponse } = require("../utils/apiFeatures");

const getEntries = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPagination(req.query);
  const filter = {};

  if (req.query.status) {
    filter.status = req.query.status;
  }

  if (req.query.license_plate) {
    filter.license_plate = new RegExp(req.query.license_plate.trim(), "i");
  }

  const [entries, total] = await Promise.all([
    ParkingEntry.find(filter)
      .populate("user_id", "name email role")
      .populate("parking_space", "space_number")
      .sort({ created_at: -1 })
      .skip(skip)
      .limit(limit),
    ParkingEntry.countDocuments(filter)
  ]);

  res.json({
    success: true,
    ...buildPaginatedResponse({ data: entries, total, page, limit })
  });
});

module.exports = {
  getEntries
};

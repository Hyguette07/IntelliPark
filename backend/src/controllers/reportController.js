const ParkingEntry = require("../models/ParkingEntry");
const asyncHandler = require("../utils/asyncHandler");
const { getPagination, buildPaginatedResponse } = require("../utils/apiFeatures");

function buildDateRangeFilter(from, to, fieldName) {
  const filter = {};

  if (from || to) {
    filter[fieldName] = {};
  }

  if (from) {
    filter[fieldName].$gte = new Date(from);
  }

  if (to) {
    filter[fieldName].$lte = new Date(to);
  }

  return filter;
}

const getExitedCarsReport = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPagination(req.query);
  const filter = {
    status: "exited",
    ...buildDateRangeFilter(req.query.from, req.query.to, "exit_time")
  };

  const [entries, total] = await Promise.all([
    ParkingEntry.find(filter)
      .populate("user_id", "name email")
      .populate("parking_space", "space_number")
      .sort({ exit_time: -1 })
      .skip(skip)
      .limit(limit),
    ParkingEntry.countDocuments(filter)
  ]);

  res.json({
    success: true,
    message: "Exited cars report fetched successfully",
    ...buildPaginatedResponse({ data: entries, total, page, limit })
  });
});

const getEnteredCarsReport = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPagination(req.query);
  const filter = buildDateRangeFilter(req.query.from, req.query.to, "entry_time");

  const [entries, total] = await Promise.all([
    ParkingEntry.find(filter)
      .populate("user_id", "name email")
      .populate("parking_space", "space_number")
      .sort({ entry_time: -1 })
      .skip(skip)
      .limit(limit),
    ParkingEntry.countDocuments(filter)
  ]);

  res.json({
    success: true,
    message: "Entered cars report fetched successfully",
    ...buildPaginatedResponse({ data: entries, total, page, limit })
  });
});

module.exports = {
  getExitedCarsReport,
  getEnteredCarsReport
};

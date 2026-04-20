const User = require("../models/User");
const asyncHandler = require("../utils/asyncHandler");
const { getPagination, buildPaginatedResponse } = require("../utils/apiFeatures");
const logAction = require("../utils/actionLogger");

const getUsers = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPagination(req.query);
  const [users, total] = await Promise.all([
    User.find().sort({ created_at: -1 }).skip(skip).limit(limit),
    User.countDocuments()
  ]);

  res.json({
    success: true,
    ...buildPaginatedResponse({ data: users, total, page, limit })
  });
});

const updateProfile = asyncHandler(async (req, res) => {
  const targetUserId = req.params.userId || req.user._id;
  const user = await User.findById(targetUserId);

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  const isSelf = req.user._id.toString() === targetUserId.toString();
  if (!isSelf && req.user.role !== "admin") {
    res.status(403);
    throw new Error("You can only update your own profile");
  }

  user.name = req.body.name || user.name;
  if (req.body.email) {
    user.email = req.body.email;
  }
  if (req.body.role && req.user.role === "admin") {
    user.role = req.body.role;
  }
  if (req.body.password) {
    user.password = req.body.password;
  }

  await user.save();
  logAction("User updated", { targetUserId: user._id, updatedBy: req.user._id });

  res.json({
    success: true,
    message: "User updated successfully",
    data: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  });
});

const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.userId);

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  await user.deleteOne();
  logAction("User deleted", { targetUserId: user._id, deletedBy: req.user._id });

  res.json({
    success: true,
    message: "User deleted successfully"
  });
});

module.exports = {
  getUsers,
  updateProfile,
  deleteUser
};

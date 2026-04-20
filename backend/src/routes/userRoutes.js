const express = require("express");
const { body, param, query } = require("express-validator");
const { getUsers, updateProfile, deleteUser } = require("../controllers/userController");
const { protect, authorize } = require("../middlewares/authMiddleware");
const validateRequest = require("../middlewares/validateMiddleware");

const router = express.Router();

router.get(
  "/",
  protect,
  authorize("admin"),
  [
    query("page").optional().isInt({ min: 1 }).withMessage("page must be a positive integer"),
    query("limit").optional().isInt({ min: 1, max: 100 }).withMessage("limit must be between 1 and 100")
  ],
  validateRequest,
  getUsers
);

router.put(
  "/me",
  protect,
  [
    body("email").optional().isEmail().withMessage("Email must be valid"),
    body("password").optional().isLength({ min: 6 }).withMessage("Password must be at least 6 characters long")
  ],
  validateRequest,
  updateProfile
);

router.put(
  "/:userId",
  protect,
  authorize("admin"),
  [
    param("userId").isMongoId().withMessage("A valid user ID is required"),
    body("email").optional().isEmail().withMessage("Email must be valid"),
    body("role").optional().isIn(["admin", "user"]).withMessage("Role must be admin or user")
  ],
  validateRequest,
  updateProfile
);

router.delete(
  "/:userId",
  protect,
  authorize("admin"),
  [param("userId").isMongoId().withMessage("A valid user ID is required")],
  validateRequest,
  deleteUser
);

module.exports = router;

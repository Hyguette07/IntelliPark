const express = require("express");
const { body, param, query } = require("express-validator");
const { getSpaces, createSpace, updateSpace, deleteSpace } = require("../controllers/spaceController");
const { protect, authorize } = require("../middlewares/authMiddleware");
const validateRequest = require("../middlewares/validateMiddleware");

const router = express.Router();

router.use(protect);

router.get(
  "/",
  [
    query("page").optional().isInt({ min: 1 }).withMessage("page must be a positive integer"),
    query("limit").optional().isInt({ min: 1, max: 100 }).withMessage("limit must be between 1 and 100")
  ],
  validateRequest,
  getSpaces
);

router.post(
  "/",
  authorize("admin"),
  [body("space_number").isInt({ min: 1 }).withMessage("space_number must be a positive integer")],
  validateRequest,
  createSpace
);

router.put(
  "/:spaceId",
  authorize("admin"),
  [
    param("spaceId").isMongoId().withMessage("A valid space ID is required"),
    body("space_number").optional().isInt({ min: 1 }).withMessage("space_number must be a positive integer"),
    body("is_occupied").optional().isBoolean().withMessage("is_occupied must be a boolean")
  ],
  validateRequest,
  updateSpace
);

router.delete(
  "/:spaceId",
  authorize("admin"),
  [param("spaceId").isMongoId().withMessage("A valid space ID is required")],
  validateRequest,
  deleteSpace
);

module.exports = router;

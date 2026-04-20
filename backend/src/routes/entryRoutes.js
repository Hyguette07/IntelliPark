const express = require("express");
const { query } = require("express-validator");
const { getEntries } = require("../controllers/entryController");
const { protect } = require("../middlewares/authMiddleware");
const validateRequest = require("../middlewares/validateMiddleware");

const router = express.Router();

router.get(
  "/",
  protect,
  [
    query("page").optional().isInt({ min: 1 }).withMessage("page must be a positive integer"),
    query("limit").optional().isInt({ min: 1, max: 100 }).withMessage("limit must be between 1 and 100")
  ],
  validateRequest,
  getEntries
);

module.exports = router;

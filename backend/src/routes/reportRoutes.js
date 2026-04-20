const express = require("express");
const { query } = require("express-validator");
const { getExitedCarsReport, getEnteredCarsReport } = require("../controllers/reportController");
const { protect } = require("../middlewares/authMiddleware");
const validateRequest = require("../middlewares/validateMiddleware");

const router = express.Router();

const dateRangeValidation = [
  query("from").optional().isISO8601().withMessage("from must be a valid ISO date-time"),
  query("to").optional().isISO8601().withMessage("to must be a valid ISO date-time"),
  query("page").optional().isInt({ min: 1 }).withMessage("page must be a positive integer"),
  query("limit").optional().isInt({ min: 1, max: 100 }).withMessage("limit must be between 1 and 100"),
  query("to").custom((value, { req }) => {
    if (req.query.from && value && new Date(req.query.from) > new Date(value)) {
      throw new Error("'from' must be earlier than or equal to 'to'");
    }

    return true;
  })
];

router.get("/exited", protect, dateRangeValidation, validateRequest, getExitedCarsReport);
router.get("/entered", protect, dateRangeValidation, validateRequest, getEnteredCarsReport);

module.exports = router;

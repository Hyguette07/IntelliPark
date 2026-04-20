const express = require("express");
const { body, param } = require("express-validator");
const {
  getVacantSpaces,
  createParkingEntry,
  processParkingExit,
  getActiveEntries
} = require("../controllers/parkingController");
const { protect } = require("../middlewares/authMiddleware");
const validateRequest = require("../middlewares/validateMiddleware");

const router = express.Router();

router.use(protect);

router.get("/vacant-spaces", getVacantSpaces);
router.get("/active", getActiveEntries);
router.post(
  "/entry",
  [body("license_plate").trim().notEmpty().withMessage("License plate is required")],
  validateRequest,
  createParkingEntry
);
router.put(
  "/exit/:entryId",
  [param("entryId").isMongoId().withMessage("A valid entry ID is required")],
  validateRequest,
  processParkingExit
);

module.exports = router;

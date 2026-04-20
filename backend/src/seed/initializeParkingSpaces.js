const ParkingSpace = require("../models/ParkingSpace");
const logger = require("../utils/logger");

async function initializeParkingSpaces() {
  const totalCapacity = parseInt(process.env.PARKING_CAPACITY || "50", 10);
  const existingCount = await ParkingSpace.countDocuments();

  if (existingCount >= totalCapacity) {
    return;
  }

  const spacesToCreate = [];
  for (let index = existingCount + 1; index <= totalCapacity; index += 1) {
    spacesToCreate.push({
      space_number: index,
      is_occupied: false,
      last_updated: new Date()
    });
  }

  if (spacesToCreate.length > 0) {
    await ParkingSpace.insertMany(spacesToCreate);
    logger.info("Parking spaces initialized", { created: spacesToCreate.length });
  }
}

module.exports = {
  initializeParkingSpaces
};

require("dotenv").config();
const app = require("./src/app");
const connectDatabase = require("./src/config/db");
const { initializeParkingSpaces } = require("./src/seed/initializeParkingSpaces");
const logger = require("./src/utils/logger");

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await connectDatabase();
    await initializeParkingSpaces();
    app.listen(PORT, () => {
      logger.info(`Server running on port ${PORT}`);
      logger.info(`Swagger docs available at http://localhost:${PORT}/api-docs`);
    });
  } catch (error) {
    logger.error("Failed to start server", error);
    process.exit(1);
  }
}

startServer();

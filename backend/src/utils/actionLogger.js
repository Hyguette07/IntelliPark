const logger = require("./logger");

function logAction(action, details = {}) {
  logger.info(action, details);
}

module.exports = logAction;

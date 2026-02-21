const fs = require('fs');

const logger = {
  log: (message) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${message}`);
  },

  error: (message) => {
    const timestamp = new Date().toISOString();
    console.error(`[${timestamp}] ERROR: ${message}`);
  },

  info: (message) => {
    const timestamp = new Date().toISOString();
    console.info(`[${timestamp}] INFO: ${message}`);
  },

  writeToFile: (message, filePath) => {
    const timestamp = new Date().toISOString();
    const logMessage = `[${timestamp}] ${message}\n`;
    fs.appendFile(filePath, logMessage, (err) => {
      if (err) {
        console.error(`Failed to write to log file: ${err}`);
      }
    });
  }
};

module.exports = logger;
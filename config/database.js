require("dotenv").config();
const { Sequelize } = require("sequelize");
const logger = require("./logger");

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: process.env.DB_DIALECT,
    logging: false,
  },
);

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    logger.info("MySQL connected successfully");
  } catch (error) {
    logger.error("MySQL connection failed", {
      message: error.message,
    });

    process.exit(1);
  }
};

module.exports = { connectDB, sequelize };

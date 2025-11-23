const { Sequelize } = require("sequelize");
require("dotenv").config();

const sequelize = new Sequelize(
  process.env.DB_NAME || "blog_demo",
  process.env.DB_USER || "sa",
  process.env.DB_PASS || "sa123456789",
  {
    host: process.env.DB_HOST || "localhost",
    dialect: "mssql",
    port: parseInt(process.env.DB_PORT) || 1433,
    dialectOptions: {
      encrypt: false,
      trustServerCertificate: true,
    },
    logging: console.log,
  }
);

module.exports = sequelize;

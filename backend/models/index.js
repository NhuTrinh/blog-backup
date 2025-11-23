const { Sequelize } = require("sequelize");

const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: "./blog.db",
});

const db = { sequelize };

module.exports = db;

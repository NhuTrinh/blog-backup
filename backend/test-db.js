const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("blog_demo", "sa", "sa123456789", {
  host: "localhost",
  dialect: "mssql",
  port: 1433,
  dialectOptions: {
    encrypt: false, 
    trustServerCertificate: true,
  },
  logging: console.log, // log SQL để debug
});

async function testConnection() {
  try {
    await sequelize.authenticate();
    console.log("Kết nối SQL Server thành công!");
  } catch (error) {
    console.error("Kết nối thất bại:", error);
  }
}

testConnection();

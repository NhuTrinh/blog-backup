require("dotenv").config();
const express = require("express");
const app = express();
const sequelize = require("./config/database");
const User = require("./models/User");
const authRoutes = require("./routes/auth");
const postRoutes = require("./routes/posts");
const verifyToken = require("./middleware/auth");
const bcrypt = require("bcryptjs");
const cors = require("cors");

app.use(cors({
  origin: "http://localhost:3000", // hoặc 3000 nếu dùng React CRA
  credentials: true
}));

app.use(express.json());
app.use("/auth", authRoutes);
app.use("/api/posts", postRoutes);

// Route test bảo vệ
app.get("/protected", verifyToken, (req, res) => {
  
  res.json({ message: `Hello ${req.user.username}, bạn đã vào route bảo vệ!` });
});

(async () => {
  try {
    await sequelize.authenticate();
    console.log("DB connected.");
    console.log("\x1b[32mDB connected.\x1b[0m");

    // Tạo bảng (nếu chưa có)
    await sequelize.sync({ force: false ,
      logging: (sql, time) => {
        console.log(`\x1b[33m[SYNC SQL]\x1b[0m ${sql} \x1b[36m(${time}ms)\x1b[0m`);
      },
      benchmark: true,});

    // Seed user admin nếu chưa tồn tại
    const existing = await User.findOne({ where: { username: "admin" } ,
      logging: (sql, time) => console.log(`\x1b[33m[SEED SQL]\x1b[0m ${sql} \x1b[36m(${time}ms)\x1b[0m`),
      benchmark: true,});
    if (!existing) {
      const hashed = await bcrypt.hash("123456", 10);
      await User.create({ username: "admin", password: hashed },
        { logging: (sql, time) => console.log(`\x1b[33m[SEED SQL]\x1b[0m ${sql} \x1b[36m(${time}ms)\x1b[0m`), benchmark: true });
      console.log("Seed user admin/123456 thành công!");
    }

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (err) {
    console.error("Unable to connect to DB:", err);
    process.exit(1);
  }
})();

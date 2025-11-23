const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  try {
    const { username, password } = req.body;

    console.log("username:", username);
    console.log("password:", password);

    // Kiểm tra username có trống không
    if (!username || !password) {
      return res.status(400).json({ message: "Username và password là bắt buộc" });
    }

    // Kiểm tra username đã tồn tại chưa
    const existingUser = await User.findOne({ where: { username } });
    if (existingUser) {
      return res.status(400).json({ message: "Username đã tồn tại" });
    }

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ username, password: hashed });

    res.status(201).json({ message: "Đăng ký thành công!", user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Lỗi server khi tạo user" });
  }
};

exports.login = async (req, res) => {
  try {
    console.log("Login attempt:", req.body.username, req.body.password);

    const { username, password } = req.body;
    const user = await User.findOne({ where: { username } });

     console.log("User from DB:", user);
    if (!user) return res.status(400).json({ message: "Sai username" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Sai password" });

    const token = jwt.sign(
      { id: user.id, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
    );

   res.json({
      message: "Đăng nhập thành công!",
      token,
      user: { id: user.id, username: user.username }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
